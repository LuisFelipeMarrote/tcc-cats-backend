import Access from "../../../domain/entities/Access";
import AuthAccessRepoInterface from "../../../infra/repositories_interface/AuthAccessRepoInterface";

export default class GetAuthAccessByBowlId {
	private accessRepo: AuthAccessRepoInterface;

	constructor(accessRepo: AuthAccessRepoInterface) {
		this.accessRepo = accessRepo;
	}

	async execute(id_bowl: string): Promise<Access[] | null> {
		const access: Access[] | null = await this.accessRepo.findByIdBowl(id_bowl);
		return access;
	}
}
