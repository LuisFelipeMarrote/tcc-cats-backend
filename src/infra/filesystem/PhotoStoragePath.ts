import path from "path";

/** Base directory for locally stored photo resources. */
export function photoStorageBase(): string {
	const fs_path: string | undefined = process.env.PHOTO_STORAGE_BASE;
	if(!fs_path) throw new Error("Path in the file system for images isn't defined")
	return path.resolve(fs_path);
}

export function resolvePhotoPath(filePath: string): string {
	return path.resolve(photoStorageBase(), filePath);
}
