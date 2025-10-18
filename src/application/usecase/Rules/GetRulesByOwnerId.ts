import Rule from "../../../domain/entities/Rule";
import RuleMapper from "../../../infra/mapper/RuleMapper";
import RuleRepoInterface from "../../../infra/repositories_interface/RuleRepoInterface";

export default class GetRulesByOwnerId {
	private ruleMapper;

	constructor(readonly ruleRepoInterface: RuleRepoInterface) {
		this.ruleMapper = new RuleMapper();
	}

	async execute(id_owner: string): Promise<any> {
		const rules: Rule[] | null = await this.ruleRepoInterface.getAllByOwnerId(id_owner);

		if (!rules) return;

		const data = rules.map((rule) => {
			return this.ruleMapper.toWeb(rule);
		});

		return data;
	}
}
