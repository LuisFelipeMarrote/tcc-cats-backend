import mongoose from "mongoose";

import GatoRepoInterface from "../repositories_interface/GatoRepoInterface";
import Gato from "../../domain/entities/Gato";
import GatoMapper, { GatoMapperInterface } from "../mapper/GatoMapper";
import AuthAccessRepo from "./AuthAccessRepo";
import AuthAccessRepoInterface from "../repositories_interface/AuthAccessRepoInterface";

export interface IGato {
	name: string;
	age: string;
	id_owner: string;
}

const GatoSchema = new mongoose.Schema<IGato>({
	name: { type: String, required: true },
	age: { type: String, required: true },
	id_owner: { type: String, required: true },
});

export default class GatoRepo implements GatoRepoInterface {
	model: mongoose.Model<IGato>;
	private mapper: GatoMapperInterface;
	private access: AuthAccessRepoInterface;

	constructor(connection: mongoose.Mongoose) {
		this.mapper = new GatoMapper();
		this.model = connection.model("Gato", GatoSchema);
		this.access = new AuthAccessRepo(connection);
	}

	async create(gato: Gato): Promise<Gato> {
		const document = this.mapper.toPersistence(gato);
		const raw = await this.model.insertOne(document);
		if (!raw) throw new Error("Couldn't create the gato document.");
		gato.setId(String(raw._id));
		return gato;
	}

	async findById(id: string): Promise<Gato> {
		const raw = await this.model.findById({ _id: id }); // nao sei se é o melhor metodo, mas foi isso
		if (!raw) throw new Error("Couldn't find gato document.");
		return this.mapper.fromPersistence(raw);
	}

	async getAllByOwnerId(id_owner: string): Promise<Gato[] | null> {
		const raws = await this.model.find({ id_owner: id_owner });
		if (!raws) return null;
		const gatos: Gato[] = raws.map((raw) => {
			return this.mapper.fromPersistence(raw);
		});
		return gatos;
	}

	async update(gato: Gato): Promise<Gato> {
		const raw = await this.model.findByIdAndUpdate(
			{ _id: gato.getId() },
			{ $set: this.mapper.toPersistence(gato) },
			{ new: true },
		);
		if (!raw) throw new Error("Couldn't update the gato document.");
		return this.mapper.fromPersistence(raw);
	}

	async delete(id: string): Promise<void> {
		const document = await this.model.findByIdAndDelete({ _id: id });
		if (!document) throw new Error("Couldn't delete the gato document.");
		await this.access.deleteByIdGato(String(document._id));
	}
}
