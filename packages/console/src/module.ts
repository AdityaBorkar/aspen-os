import type { Module, ModuleDefinition } from "@aspen-os/platform/server";

import { createContractor } from "#/workflows/contractor/create";
import { deleteContractor } from "#/workflows/contractor/delete";
import { getContractor, listContractors } from "#/workflows/contractor/read";
import { updateContractor } from "#/workflows/contractor/update";
import { assignContractor } from "#/workflows/organization/assign-contractor";
import { createOrganization } from "#/workflows/organization/create";
import { deleteOrganization } from "#/workflows/organization/delete";
import { getOrganization } from "#/workflows/organization/get";
import { getOrganizationBySlug } from "#/workflows/organization/get-by-slug";
import { listOrganizations } from "#/workflows/organization/list";
import { listOrganizationBranding } from "#/workflows/organization/list-branding";
import { listOrganizationsByContractor } from "#/workflows/organization/list-by-contractor";
import { getOrganizationLogoUrl } from "#/workflows/organization/logo/get-url";
import { removeOrganizationLogo } from "#/workflows/organization/logo/remove";
import { uploadOrganizationLogo } from "#/workflows/organization/logo/upload";
import {
	attachOrganizationLogo,
	issueOrganizationLogoUploadUrl,
} from "#/workflows/organization/logo/upload-url";
import { createResolveDatabase } from "#/workflows/organization/resolve-database";
import { unassignContractor } from "#/workflows/organization/unassign-contractor";
import { updateOrganization } from "#/workflows/organization/update";
import { listStorageBuckets } from "#/workflows/storage/list";
import { provisionStorageBucket } from "#/workflows/storage/provision";
import { createUser } from "#/workflows/user/create";
import { deleteUser } from "#/workflows/user/delete";
import { getUser } from "#/workflows/user/get";
import { listUsers } from "#/workflows/user/list";
import { listUserOrganizations } from "#/workflows/user/list-organizations";
import { addOrganizationMember } from "#/workflows/user/member/add";
import { getOrganizationMember } from "#/workflows/user/member/get";
import { listOrganizationMembers } from "#/workflows/user/member/list";
import { removeOrganizationMember } from "#/workflows/user/member/remove";
import { updateOrganizationMember } from "#/workflows/user/member/update";
import { updateUser } from "#/workflows/user/update";
import { defs } from "./defs";

export type ConsoleConfig = undefined;

export class Console implements Module<"console"> {
	static create(config: ConsoleConfig): ModuleDefinition<"console", typeof defs> {
		return {
			cleanup: () => {},
			initialize: () => new Console(config),
			prepare: () => defs,
		};
	}

	readonly $name = "console" as const;
	readonly $dependencies: readonly string[] = [];
	readonly $config: ConsoleConfig;

	constructor(config: ConsoleConfig) {
		this.$config = config;
	}

	get organizations() {
		return {
			assignContractor,
			attachLogo: attachOrganizationLogo,
			create: createOrganization,
			delete: deleteOrganization,
			get: getOrganization,
			getBySlug: getOrganizationBySlug,
			getLogoUrl: getOrganizationLogoUrl,
			issueLogoUploadUrl: issueOrganizationLogoUploadUrl,
			list: listOrganizations,
			listBranding: listOrganizationBranding,
			listByContractor: listOrganizationsByContractor,
			removeLogo: removeOrganizationLogo,
			resolveDatabase: createResolveDatabase,
			unassignContractor,
			update: updateOrganization,
			uploadLogo: uploadOrganizationLogo,
		};
	}

	readonly storage = {
		list: listStorageBuckets,
		provision: provisionStorageBucket,
	};

	readonly contractors = {
		create: createContractor,
		delete: deleteContractor,
		get: getContractor,
		list: listContractors,
		update: updateContractor,
	};

	readonly users = {
		addMember: addOrganizationMember,
		create: createUser,
		delete: deleteUser,
		get: getUser,
		getMember: getOrganizationMember,
		list: listUsers,
		listMembers: listOrganizationMembers,
		listOrganizations: listUserOrganizations,
		removeMember: removeOrganizationMember,
		update: updateUser,
		updateMember: updateOrganizationMember,
	};
}
