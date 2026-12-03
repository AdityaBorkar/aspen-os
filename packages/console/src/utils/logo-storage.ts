import type { FileObject, StorageUnit } from "@aspen-os/platform/server";

import { LOGO_KEY_PREFIX, MAX_LOGO_SIZE } from "#/schemas/logo";
import type { LogoContentType, LogoOwnerType } from "#/schemas/logo";

export type LogoUploadBody = Buffer | ReadableStream | string;

/** Accept workflow logo input as bytes: pass through Buffer/stream, decode data-URL strings. */
export function toLogoUploadBody(body: unknown): LogoUploadBody {
	if (body instanceof Buffer || body instanceof ReadableStream) {
		return body;
	}
	if (typeof body === "string") {
		const dataUrl = /^data:(?<mime>[^;,]+)?;base64,(?<payload>.*)$/s.exec(body);
		if (dataUrl) {
			return Buffer.from(dataUrl.groups?.payload ?? "", "base64");
		}
		return body;
	}
	throw new Error("Invalid logo body: expected a string, Buffer, or ReadableStream.");
}

interface ComputeLogoKeyInput {
	fileName: string;
	ownerId: string;
	ownerType: LogoOwnerType;
}

export function sanitizeLogoFileName(fileName: string): string {
	const withoutPaths = fileName
		.replaceAll(/[\\/]+/g, "_")
		.replaceAll("\0", "")
		.trim();
	const collapsed = withoutPaths.replaceAll(/\s+/g, "-");
	return collapsed.slice(0, 255) || "logo";
}

export function computeLogoKey(input: ComputeLogoKeyInput): string {
	const safeName = sanitizeLogoFileName(input.fileName);
	return `${LOGO_KEY_PREFIX}${input.ownerType}/${input.ownerId}/${safeName}`;
}

export function assertLogoContentType(contentType: string): asserts contentType is LogoContentType {
	const allowed = [
		"image/avif",
		"image/gif",
		"image/jpeg",
		"image/png",
		"image/svg+xml",
		"image/webp",
	];
	if (!allowed.includes(contentType)) {
		throw new Error(`Content type "${contentType}" is not allowed for logos.`);
	}
}

export function assertLogoBodySize(body: LogoUploadBody): void {
	if (body instanceof ReadableStream) {
		return;
	}
	const size = body instanceof Buffer ? body.byteLength : Buffer.byteLength(body);
	if (size > MAX_LOGO_SIZE) {
		throw new Error(`Logo exceeds maximum size of ${MAX_LOGO_SIZE} bytes.`);
	}
	if (size === 0) {
		throw new Error("Logo body must not be empty.");
	}
}

interface UploadLogoObjectInput {
	body: LogoUploadBody;
	contentType: string;
	key: string;
	ownerId: string;
}

export async function uploadLogoObject(
	storage: StorageUnit,
	input: UploadLogoObjectInput,
): Promise<FileObject> {
	assertLogoContentType(input.contentType);
	assertLogoBodySize(input.body);
	return storage.upload({
		body: input.body,
		contentType: input.contentType,
		key: input.key,
		metadata: { ownerId: input.ownerId },
	});
}

export async function getLogoSignedUrl(
	storage: StorageUnit,
	key: string,
	expiresIn?: number,
): Promise<string> {
	return storage.getSignedGetUrl(key, { expiresIn: expiresIn ?? 3600 });
}

export async function getLogoUploadUrl(
	storage: StorageUnit,
	key: string,
	contentType: string,
	expiresIn?: number,
): Promise<string> {
	assertLogoContentType(contentType);
	return storage.getSignedPutUrl(key, {
		contentType,
		expiresIn: expiresIn ?? 1800,
	});
}

export async function removeLogoObject(storage: StorageUnit, key: string): Promise<void> {
	await storage.remove(key);
}

export async function logoObjectExists(storage: StorageUnit, key: string): Promise<boolean> {
	return storage.exists(key);
}
