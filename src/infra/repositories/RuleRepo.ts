import mongoose from "mongoose";
import RuleRepoInterface from "../repositories_interface/RuleRepoInterface";
import Window from "../../types/Window";
import Rule from "../../domain/entities/Rule";
import RuleMapper from "../mapper/RuleMapper";
import AuthAccessRepo from "./AuthAccessRepo";
import AuthAccessRepoInterface from "../repositories_interface/AuthAccessRepoInterface";

export interface IRule {
	name: string;
	window: Window;
	id_owner: string;
	quantity: number;
}

export const RuleSchema = new mongoose.Schema<IRule>({
	name: { type: String, required: true },
	window: { type: Object, required: true },
	quantity: { type: Number, required: true },
	id_owner: { type: String, required: true },
});

export default class RuleRepo implements RuleRepoInterface {
	model: mongoose.Model<IRule>;
	private ruleMapper: RuleMapper;
	private access: AuthAccessRepoInterface;

	constructor(connection: mongoose.Mongoose) {
		this.model = connection.model("Rule", RuleSchema);
		this.ruleMapper = new RuleMapper();
		this.access = new AuthAccessRepo(connection);
	}

	async findById(id: string): Promise<Rule> {
		const document: any = await this.model.findById(id);
		if (!document) throw new Error("Couldn't find the rule document.");
		return this.ruleMapper.fromPersistence(document);
	}

	async create(rule: Rule): Promise<string> {
		const document = this.ruleMapper.toPersistence(rule);
		const result = await this.model.insertOne(document);
		if (!result) throw new Error("Couldn't create a new rule document.");
		return result.id;
	}

	async getAllByOwnerId(id_owner: string): Promise<Rule[] | null> {
		const documents: any[] = await this.model.find({ id_owner: id_owner });
		if (!documents) return null;
		const rules: Rule[] = documents.map((document) => {
			return this.ruleMapper.fromPersistence(document);
		});

		return rules;
	}

	async update(rule: Rule): Promise<Rule> {
		const document = await this.model.findByIdAndUpdate(
			{ _id: rule.getId() },
			{ $set: this.ruleMapper.toPersistence(rule) },
			{ new: true },
		);
		if (!document) throw new Error("Couldn't update the rule document.");
		return this.ruleMapper.fromPersistence(document);
	}

	async delete(id: string, id_owner: string): Promise<void> {
		const document = await this.model.findByIdAndDelete({ _id: id, id_owner: id_owner });
		if (!document) throw new Error("Couldn't delete the rule document.");
		await this.access.deleteByIdRule(String(document._id));
	}
}
