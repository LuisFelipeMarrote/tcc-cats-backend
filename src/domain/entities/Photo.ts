export default class Photo {
	private id: string | undefined;
	private path: string;
	private format: string;
	private date: Date;
	private id_resource: string;

	constructor(
		path: string,
		format: string,
		id_resource: string,
		date: Date = new Date(),
		id?: string,
	) {
		this.path = path;
		this.format = format;
		this.id_resource = id_resource;
		this.date = date;
		this.id = id;
	}

	getId(): string | undefined {
		return this.id;
	}

	getDate(): Date {
		return this.date;
	}

	getPath(): string {
		return this.path;
	}

	getFormat(): string {
		return this.format;
	}

	getIdResource(): string {
		return this.id_resource;
	}
}
