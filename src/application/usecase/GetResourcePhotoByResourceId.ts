import Photo from "../../domain/entities/Photo";
import PhotoResourceRepoInterface from "../../infra/repositories_interface/PhotoResourceRepoInterface";
import ReadFileFromFS from "./Photo/ReadFileFromFS";

export default class GetResourcePhotoByResourceId {
	private photoResourceRepo: PhotoResourceRepoInterface;

	constructor(photoResourceRepo: PhotoResourceRepoInterface) {
		this.photoResourceRepo = photoResourceRepo;
	}

	async execute(id_resources: string[]): Promise<Map<Buffer<ArrayBufferLike>, string>> {
		const mapPathToIdResource = new Map<string, string>();
		for (const id_resource of id_resources) {
			const photo: Photo | null = await this.photoResourceRepo.findByResourceId(id_resource);
			if (!photo) continue;
			mapPathToIdResource.set(photo.getPath(), id_resource);
		}
		const mapBufferToIdResource = new Map<Buffer<ArrayBufferLike>, string>();

		const readFileFromFS = new ReadFileFromFS();
		for (const [path, id_resource] of mapPathToIdResource) {
			const buffer = await readFileFromFS.execute(path);
			if (!buffer) continue;
			mapBufferToIdResource.set(buffer, id_resource);
		}

		return mapBufferToIdResource;
	}
}
