import AuthAccessRepoInterface from "../../../infra/repositories_interface/AuthAccessRepoInterface";

export default class DeleteAuthAccess {
	private accessRepo: AuthAccessRepoInterface;

	constructor(accessRepo: AuthAccessRepoInterface) {
		this.accessRepo = accessRepo;
	}

	async execute(id: string): Promise<void> {
		return await this.accessRepo.delete(id);
	}
}
