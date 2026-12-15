import mongoose from "mongoose";
import AuthAccessRepoInterface from "../repositories_interface/AuthAccessRepoInterface";
import Access from "../../domain/entities/Access";
import AccessMapper, { AccessMapperInterface } from "../mapper/AccessMapper";

export interface IAccess {
	id_gato: string;
	id_bowl: string;
	id_rule: string;
	id_owner: string;
	lastRegister: Date;
}

const AuthAccessSchema = new mongoose.Schema<IAccess>({
	id_gato: { type: String, required: true },
	id_bowl: { type: String, required: true },
	id_rule: { type: String, required: true },
	id_owner: { type: String, required: true },
	lastRegister: { type: Date, required: false },
});

export default class AuthAccessRepo implements AuthAccessRepoInterface {
	model: mongoose.Model<IAccess>;
	private mapper: AccessMapperInterface;

	constructor(connection: mongoose.Mongoose) {
		this.model = connection.model("AuthAccess", AuthAccessSchema);
		this.mapper = new AccessMapper();
	}

	async create(access: Access): Promise<string> {
		const document = this.mapper.toPersistence(access);
		const raw = await this.model.insertOne(document);
		if (!raw) throw new Error("Couldn't create the access document.");
		return raw.id;
	}

	async findByIdBowl(id_bowl: string): Promise<Access[] | null> {
		const raws = await this.model.find({ id_bowl: id_bowl });
		if (!raws) return null;
		const multiAccess: Access[] = raws.map((raw) => {
			return this.mapper.fromPersistence(raw);
		});
		return multiAccess;
	}

	async findByIdBowlAndIdGato(id_bowl: string, id_gato: string): Promise<Access | null> {
		const raw = await this.model.findOne({ id_bowl: id_bowl, id_gato: id_gato });
		if (!raw) return null;
		const access: Access = this.mapper.fromPersistence(raw);
		return access;
	}
	async getAll(id_owner: string): Promise<Access[]> {
		const raws = await this.model.find({ id_owner: id_owner });
		const multiAccess: Access[] = raws.map((raw) => {
			return this.mapper.fromPersistence(raw);
		});
		return multiAccess;
	}

	async update(access: Access): Promise<void> {
		const document = this.mapper.toPersistence(access);
		const raw = await this.model.updateOne(document);
		if (!raw) throw new Error("Couldn't update the access document.");
		return;
	}

	async delete(id: string): Promise<void> {
		const result = await this.model.findByIdAndDelete(id);
		if (!result) throw new Error("Couldn't delete access document");
		return;
	}

	async deleteByIdGato(id_gato: string): Promise<void> {
		const result = await this.model.deleteMany({ id_gato: id_gato });
		if (!result) throw new Error("Couldn't delete access document by id_gato");
		return;
	}

	async deleteByIdBowl(id_bowl: string): Promise<void> {
		const result = await this.model.deleteMany({ id_bowl: id_bowl });
		if (!result) throw new Error("Couldn't delete access document by id_bowl");
		return;
	}

	async deleteByIdRule(id_rule: string): Promise<void> {
		const result = await this.model.deleteMany({ id_rule: id_rule });
		if (!result) throw new Error("Couldn't delete access document by id_rule");
		return;
	}
}
