import type { QueryScopeDecl } from "#/query/define-source";
import type { QueryFilterNode, QueryOperator } from "#/query/model";

import { QueryError } from "@adistack/query/backend";
import type { JsonValue } from "@aspen-os/platform/server";

/** Envelope subset carrying the entity scope inputs (`*.query` + `*.list` share it). */
export interface EntityScopeInput {
  readonly entityId?: string;
  readonly entityType?: string;
}

/** Envelope subset carrying the label scope inputs. */
export interface LabelScopeInput {
  readonly includeGlobal?: boolean;
  readonly scopeId?: string | null;
  readonly scopeType?: string | null;
}

/** Mandatory `eq` arm (scope narrowing); the value travels as a literal. */
export function scopeCondition(columnId: string, value: JsonValue): QueryFilterNode {
  return {
    condition: {
      columnId,
      combinator: "and",
      id: `${columnId}-scope`,
      operator: "eq",
      value: { kind: "literal", value },
    },
    kind: "condition",
  };
}

/** Facet filter arm over a caller-supplied operator; values travel as literals. */
export function filterCondition(
  columnId: string,
  operator: QueryOperator,
  value: JsonValue,
): QueryFilterNode {
  return {
    condition: {
      columnId,
      combinator: "and",
      id: `${columnId}-filter`,
      operator,
      value: { kind: "literal", value },
    },
    kind: "condition",
  };
}

/** AND-composition that drops absent arms (no `WHERE` residue). */
export function andNodes(
  id: string,
  nodes: readonly (QueryFilterNode | undefined)[],
): QueryFilterNode | undefined {
  const children = nodes.filter((node) => node !== undefined);
  if (children.length === 0) {
    return undefined;
  }
  if (children.length === 1) {
    return children[0];
  }
  return { children: [...children], combinator: "and", id, kind: "group" };
}

function requiredEntityScope(source: string, input: EntityScopeInput): QueryFilterNode {
  if (input.entityType === undefined || input.entityId === undefined) {
    throw new QueryError(
      "INVALID_FILTER_VALUE",
      `Query "${source}" needs entityType and entityId`,
      { hint: "pass the owning entityType + entityId; scoped records are never listed unscoped" },
    );
  }
  // SAFETY: both scope arms are defined, so `andNodes` returns the pair group.
  return andNodes(`${source}-scope`, [
    scopeCondition("entityType", input.entityType),
    scopeCondition("entityId", input.entityId),
  ]) as QueryFilterNode;
}

/** Global rows carry null scope; matching rows carry the pair. */
function globalScopeNode(source: string): QueryFilterNode {
  return {
    children: [
      {
        condition: {
          columnId: "scopeType",
          combinator: "and",
          id: `${source}-scope-global-type`,
          operator: "isEmpty",
          value: { kind: "literal", value: null },
        },
        kind: "condition",
      },
      {
        condition: {
          columnId: "scopeId",
          combinator: "and",
          id: `${source}-scope-global-id`,
          operator: "isEmpty",
          value: { kind: "literal", value: null },
        },
        kind: "condition",
      },
    ],
    combinator: "and",
    id: `${source}-scope-global`,
    kind: "group",
  };
}

/**
 * Label scope narrowing: a set pair selects the scope (plus globals when
 * `includeGlobal`); a partial pair narrows on the set half.
 * `includeGlobal: false` without a pair has no sargable reading
 * (`isNotEmpty` is not an admitted operator) and fails closed with a fix
 * hint. `list` and `query` share this — one semantic, not two.
 */
export function labelScopeFilter(
  source: string,
  input: LabelScopeInput,
): QueryFilterNode | undefined {
  const includeGlobal = input.includeGlobal ?? true;
  const { scopeId, scopeType } = input;
  if (scopeType != null && scopeId != null) {
    const match: QueryFilterNode = {
      children: [scopeCondition("scopeType", scopeType), scopeCondition("scopeId", scopeId)],
      combinator: "and",
      id: `${source}-scope-match`,
      kind: "group",
    };
    if (includeGlobal) {
      return {
        children: [globalScopeNode(source), match],
        combinator: "or",
        id: `${source}-scope`,
        kind: "group",
      };
    }
    return match;
  }
  if (scopeType != null || scopeId != null) {
    return scopeType != null
      ? scopeCondition("scopeType", scopeType)
      : scopeCondition("scopeId", scopeId);
  }
  if (includeGlobal) {
    return undefined;
  }
  throw new QueryError(
    "INVALID_FILTER_VALUE",
    "Label query with includeGlobal: false needs scopeType and scopeId",
    { hint: "pass scopeType + scopeId, or drop includeGlobal: false to include global labels" },
  );
}

/**
 * Scope arm for one source from the envelope's scope inputs. The source's
 * `scope` declaration picks the strategy — workflows never branch on scope
 * shape themselves.
 */
export function resolveScopeFilter(
  source: string,
  scope: QueryScopeDecl,
  input: EntityScopeInput & LabelScopeInput,
): QueryFilterNode | undefined {
  switch (scope.kind) {
    case "none": {
      return undefined;
    }
    case "entity": {
      if (scope.required) {
        return requiredEntityScope(source, input);
      }
      return andNodes(`${source}-scope`, [
        input.entityType === undefined ? undefined : scopeCondition("entityType", input.entityType),
        input.entityId === undefined ? undefined : scopeCondition("entityId", input.entityId),
      ]);
    }
    case "label": {
      return labelScopeFilter(source, input);
    }
  }
}
