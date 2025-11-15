import RuleRepoInterface from "../../../infra/repositories_interface/RuleRepoInterface";

export default class DeleteRule {
	private ruleRepo;

	constructor(ruleRepo: RuleRepoInterface) {
		this.ruleRepo = ruleRepo;
	}

	async execute(id: string, id_owner: string): Promise<any> {
		return await this.ruleRepo.delete(id, id_owner);
	}
}
