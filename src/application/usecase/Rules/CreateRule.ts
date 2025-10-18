import Rule from "../../../domain/entities/Rule";
import RuleRepoInterface from "../../../infra/repositories_interface/RuleRepoInterface";

export type RuleCreateDTO = {
	window: number;
	// maxWindowsPerDay: number;
	name: string;
	id_owner: string;
};

export default class CreateRule {
	constructor(readonly ruleRepoInterface: RuleRepoInterface) {}
	async execute(ruleCreateDTO: RuleCreateDTO): Promise<string> {
		const rule: Rule = new Rule(
			ruleCreateDTO.window,
			// ruleCreateDTO.maxWindowsPerDay,
			ruleCreateDTO.name,
			ruleCreateDTO.id_owner,
		);
		const result = await this.ruleRepoInterface.create(rule);
		return result;
	}
}
