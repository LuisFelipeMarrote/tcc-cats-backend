import Log from "../../../domain/entities/Log";
import PhotoLogRepoInterface from "../../../infra/repositories_interface/PhotoLogRepoInterface";
import PhotoRepoInterface from "../../../infra/repositories_interface/PhotoRepoInterface";

export default class GetPhotoLogsByDate {
	private photoLogRepo: PhotoLogRepoInterface;
	private photoRepo: PhotoRepoInterface;
	constructor(photoLogRepo: PhotoLogRepoInterface, photoRepo: PhotoRepoInterface) {
		this.photoLogRepo = photoLogRepo;
		this.photoRepo = photoRepo;
	}
	// (path: string, format: string, id_resource: string, date?: Date, id?: string)
	async execute(date: Date, id_owner: string): Promise<any[]> {
		const logs: Log[] = await this.photoLogRepo.getAllByDate(date, id_owner);
		const result: any[] = [];
		for (const log of logs) {
			result.push({
				date: log.getDate(),
				url: await this.photoRepo.get(log.getPath()),
				status: log.getStatus(),
			});
		}
		return result;
	}
}
