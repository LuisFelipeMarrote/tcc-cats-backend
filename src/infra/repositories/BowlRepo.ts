import mongoose from "mongoose";
import Bowl, { CreateBowlByIBowl, IBowl, RegisterBowl } from "../../domain/entities/Bowl";
import BowlRepoInterface from "../repositories_interface/BowlRepoInterface";
import AuthAccessRepo from "./AuthAccessRepo";
import AuthAccessRepoInterface from "../repositories_interface/AuthAccessRepoInterface";

const BowlSchema = new mongoose.Schema<IBowl>({
	typeOfFood: { type: String, required: true },
	location: { type: String, required: true },
	id_owner: { type: String, required: true },
	id_hardware: { type: String, required: true, unique: true },
});

export default class BowlRepo implements BowlRepoInterface {
	model: mongoose.Model<IBowl>;
	private access: AuthAccessRepoInterface;

	constructor(connection: mongoose.Mongoose) {
		this.model = connection.model("Bowl", BowlSchema);
		this.access = new AuthAccessRepo(connection);
	}

	async getAll(id_owner: string): Promise<Bowl[]> {
		return await this.model.find({ id_owner: id_owner });
	}

	async create(bowl: RegisterBowl): Promise<string> {
		const exists = await this.model.findOne({ id_hardware: bowl.id_hardware });
		if (exists) throw new Error("Bowl with this id_hardware already exists");
		const result = await this.model.insertOne(bowl.getIBowl());
		if (!result) throw new Error("Couldn't create a bowl.");
		return result.id;
	}

	async findByIdHardware(id_hardware: string): Promise<Bowl> {
		const data = await this.model.findOne({ id_hardware: id_hardware }); // nao sei se é o melhor metodo, mas foi isso
		if (!data) throw new Error("Can't find document");
		return CreateBowlByIBowl(data, data._id.toString());
	}

	async findById(id: string): Promise<Bowl> {
		const data = await this.model.findById({ _id: id }); // nao sei se é o melhor metodo, mas foi isso
		if (!data) throw new Error("Can't find document");
		return CreateBowlByIBowl(data, data._id.toString());
	}

	async update(id: string, bowl: RegisterBowl): Promise<void> {
		const document = await this.model.findByIdAndUpdate(
			{ _id: id },
			{ $set: bowl.getIBowl() },
			{ new: true },
		);
		if (!document) throw new Error("Couldn't create a bowl.");
		return;
	}

	async delete(id_owner: string, id: string): Promise<void> {
		const document = await this.model.findByIdAndDelete({ _id: id, id_owner: id_owner });
		if (!document) throw new Error("Couldn't delete the bowl document.");
		await this.access.deleteByIdBowl(String(document._id));
	}
}
