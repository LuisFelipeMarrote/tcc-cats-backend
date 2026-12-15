import Photo from "../../../domain/entities/Photo";
import PhotoResourceRepoInterface from "../../../infra/repositories_interface/PhotoResourceRepoInterface";

export default class GetPhotoResource {
	private photoResourceRepo: PhotoResourceRepoInterface;

	constructor(photoResourceRepo: PhotoResourceRepoInterface) {
		this.photoResourceRepo = photoResourceRepo;
	}
	// (path: string, format: string, id_resource: string, date?: Date, id?: string)
	async execute(id_resource: string): Promise<Photo> {
		const photo: Photo | null = await this.photoResourceRepo.findByResourceId(id_resource);
		if (!photo) throw new Error("Couldn't find photo resource by resource id.");
		return photo;
	}
}
