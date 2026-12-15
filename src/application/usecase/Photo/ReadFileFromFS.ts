import fs from "fs/promises";
import { resolvePhotoPath } from "../../../infra/filesystem/PhotoStoragePath";

export default class ReadFileFromFS {
	constructor() {}

	async execute(file_path: string | undefined): Promise<Buffer<ArrayBufferLike> | undefined> {
		try {
			if (!file_path) throw new Error("No path sent.");
			const filePath = resolvePhotoPath(file_path);
			const photo: Buffer<ArrayBufferLike> = await fs.readFile(filePath);
			return photo;
		} catch (error) {
			console.log("Error in Read File from file system: ", error);
		}
	}
}
