import mongoose from "mongoose";

import PhotoResourceRepoInterface from "../repositories_interface/PhotoResourceRepoInterface";
import PhotoResourceMapper, { PhotoResourceMapperInterface } from "../mapper/PhotoResourceMapper";
import Photo from "../../domain/entities/Photo";

export interface IPhotoResource {
	id_resource: string;
	path: string;
	format: string;
	date: Date;
}

const PhotoResourceSchema = new mongoose.Schema<IPhotoResource>({
	id_resource: { type: String, required: true },
	path: { type: String, required: true },
	format: { type: String, required: true },
	date: { type: Date, required: true },
});

export default class PhotoResourceRepo implements PhotoResourceRepoInterface {
	model: mongoose.Model<IPhotoResource>;
	private mapper: PhotoResourceMapperInterface;

	constructor(connection: mongoose.Mongoose) {
		this.mapper = new PhotoResourceMapper();
		this.model = connection.model("PhotoResource", PhotoResourceSchema);
	}

	async create(photo: Photo): Promise<string> {
		const document = this.mapper.toPersistence(photo);
		const raw = await this.model.insertOne(document);
		if (!raw) throw new Error("Couldn't create the photo document.");
		return raw.id;
	}

	async findByResourceId(id_resource: string): Promise<Photo | null> {
		const raw: any = await this.model.findOne({ id_resource: id_resource }); // nao sei se é o melhor metodo, mas foi isso

		if (!raw) return null;
		const photo: Photo = this.mapper.fromPersistence(raw);
		return photo;
	}

	// async getAllByOwnerId(id_owner: string): Promise<Gato[] | null> {
	// 	const raws = await this.model.find({ id_owner: id_owner });
	// 	if (!raws) return null;
	// 	const gatos: Gato[] = raws.map((raw) => {
	// 		return this.mapper.fromPersistence(raw);
	// 	});
	// 	return gatos;
	// }

	// async update(gato: Gato): Promise<Gato> {
	// 	console.log(this.mapper.toPersistence(gato));
	// 	const raw = await this.model.findByIdAndUpdate(
	// 		{ _id: gato.getId() },
	// 		{ $set: this.mapper.toPersistence(gato) },
	// 		{ new: true },
	// 	);
	// 	if (!raw) throw new Error("Couldn't update the gato document.");
	// 	return this.mapper.fromPersistence(raw);
	// }

	// async delete(id: string): Promise<void> {
	// 	const document = await this.model.findByIdAndDelete({ _id: id });
	// 	if (!document) throw new Error("Couldn't delete the gato document.");
	// }
}
