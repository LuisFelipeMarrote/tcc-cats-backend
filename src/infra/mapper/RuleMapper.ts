import Rule from "../../domain/entities/Rule";

export default class RuleMapper {
	constructor() {}

	fromPersistence(raw: any): Rule {
		return new Rule(raw.window.value, raw.name, raw.id_owner, raw._id);
	}

	toPersistence(rule: Rule): any {
		return {
			window: rule.getWindow(),
			// maxWindowsPerDay: rule.getMaxWindowsPerDay(),
			name: rule.getName(),
			id_owner: rule.getIdOwner(),
		};
	}

	toWeb(rule: Rule): any {
		return {
			window: rule.getWindow().getValue(),
			// maxWindowsPerDay: rule.getMaxWindowsPerDay(),
			name: rule.getName(),
			id_owner: rule.getIdOwner(),
			id: rule.getId(),
		};
	}
}
