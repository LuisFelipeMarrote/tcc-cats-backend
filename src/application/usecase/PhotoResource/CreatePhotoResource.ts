import Photo from "../../../domain/entities/Photo";
import PhotoResourceRepoInterface from "../../../infra/repositories_interface/PhotoResourceRepoInterface";

export default class CreatePhotoResource {
	private photoResourceRepo: PhotoResourceRepoInterface;

	constructor(photoResourceRepo: PhotoResourceRepoInterface) {
		this.photoResourceRepo = photoResourceRepo;
	}
	// (path: string, format: string, id_resource: string, date?: Date, id?: string)
	async execute(data: any): Promise<string> {
		const photo = new Photo(data.path, data.format, data.id_resource, new Date());
		const result = await this.photoResourceRepo.create(photo);
		return result;
	}
}
