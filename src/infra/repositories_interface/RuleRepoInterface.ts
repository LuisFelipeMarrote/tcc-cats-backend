import Rule from "../../domain/entities/Rule";

export default interface RuleRepoInterface {
	create(rule: Rule): Promise<string>;
	findById(id: string): Promise<Rule>;
	getAllByOwnerId(id_owner: string): Promise<Rule[] | null>;
	update(rule: Rule): Promise<Rule>;
	delete(id: string, id_owner: string): Promise<void>;
}
