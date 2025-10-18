import Rule from "../../../domain/entities/Rule";
import RuleMapper from "../../../infra/mapper/RuleMapper";
import RuleRepoInterface from "../../../infra/repositories_interface/RuleRepoInterface";

export type RuleUpdateDTO = {
	window: number;
	// maxWindowsPerDay: number;
	name: string;
	id_owner: string;
	id: string;
};

export default class UpdateRule {
	private ruleMapper;

	constructor(readonly ruleRepoInterface: RuleRepoInterface) {
		this.ruleMapper = new RuleMapper();
	}

	async execute(ruleUpdateDTO: RuleUpdateDTO): Promise<any> {
		const rule: Rule = new Rule(
			ruleUpdateDTO.window,
			// ruleUpdateDTO.maxWindowsPerDay,
			ruleUpdateDTO.name,
			ruleUpdateDTO.id_owner,
			ruleUpdateDTO.id,
		);
		const result = await this.ruleRepoInterface.update(rule);
		return this.ruleMapper.toWeb(result);
	}
}
