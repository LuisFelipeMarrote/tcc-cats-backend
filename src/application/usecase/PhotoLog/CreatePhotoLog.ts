import Log from "../../../domain/entities/Log";
import PhotoLogRepoInterface from "../../../infra/repositories_interface/PhotoLogRepoInterface";
import PhotoRepoInterface from "../../../infra/repositories_interface/PhotoRepoInterface";

export default class CreatePhotoLog {
	private photoLogRepo: PhotoLogRepoInterface;
	private photoRepo: PhotoRepoInterface;
	constructor(photoLogRepo: PhotoLogRepoInterface, photoRepo: PhotoRepoInterface) {
		this.photoLogRepo = photoLogRepo;
		this.photoRepo = photoRepo;
	}
	// (path: string, format: string, id_resource: string, date?: Date, id?: string)
	async execute(
		file: any,
		id_owner: string,
		status: string,
		id_resource?: string,
	): Promise<string> {
		const path = await this.photoRepo.save(file);
		const log = new Log(path, id_owner, status, new Date());
		if (id_resource) log.setIdResource(id_resource);
		const result = await this.photoLogRepo.create(log);
		return result;
	}
}
