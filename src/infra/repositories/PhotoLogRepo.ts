import mongoose from "mongoose";

import PhotoLogMapper, { PhotoLogMapperInterface } from "../mapper/PhotoLogMapper";
import PhotoLogRepoInterface from "../repositories_interface/PhotoLogRepoInterface";
import Log from "../../domain/entities/Log";

export interface IPhotoResource {
	id_resource: string | undefined;
	path: string;
	status: string;
	date: Date;
	id_owner: string;
}

const PhotoLogSchema = new mongoose.Schema<IPhotoResource>({
	id_resource: { type: String, required: false },
	path: { type: String, required: true },
	status: { type: String, required: true },
	date: { type: Date, required: true },
	id_owner: { type: String, required: true },
});

export default class PhotoLogRepo implements PhotoLogRepoInterface {
	model: mongoose.Model<IPhotoResource>;
	private mapper: PhotoLogMapperInterface;

	constructor(connection: mongoose.Mongoose) {
		this.mapper = new PhotoLogMapper();
		this.model = connection.model("PhotoLog", PhotoLogSchema);
	}

	async create(log: Log): Promise<string> {
		const document = this.mapper.toPersistence(log);
		const raw = await this.model.insertOne(document);
		if (!raw) throw new Error("Couldn't create the photo document.");
		return raw.id;
	}

	async getAllByDate(date: Date, id_owner: string): Promise<Log[]> {
		const raws: any[] = await this.model.find({ id_owner: id_owner, date: { $gt: date } });
		const logs: Log[] = raws.map((raw) => {
			return this.mapper.fromPersistence(raw);
		});
		return logs;
	}
}
