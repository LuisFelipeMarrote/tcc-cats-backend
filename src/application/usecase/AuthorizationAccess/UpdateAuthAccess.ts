import Access from "../../../domain/entities/Access";
import AuthAccessRepoInterface from "../../../infra/repositories_interface/AuthAccessRepoInterface";

export default class UpdateAuthAccess {
	private accessRepo: AuthAccessRepoInterface;

	constructor(accessRepo: AuthAccessRepoInterface) {
		this.accessRepo = accessRepo;
	}

	async execute(access: Access): Promise<void> {
		return await this.accessRepo.update(access);
	}
}
