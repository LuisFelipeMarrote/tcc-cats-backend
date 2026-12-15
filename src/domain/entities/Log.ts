export default class Log {
	private id: string | undefined;
	private path: string;
	private date: Date;
	private status: string;
	private id_resource: string | undefined;
	private id_owner: string;

	constructor(
		path: string,
		id_owner: string,
		status: string,
		date: Date = new Date(),
		id?: string,
	) {
		this.path = path;
		this.id_owner = id_owner;
		this.status = status;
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

	getIdOwner(): string {
		return this.id_owner;
	}

	setStatus(status: string) {
		this.status = status;
	}

	getStatus() {
		return this.status;
	}

	setIdResource(id_resource: string): void {
		this.id_resource = id_resource;
	}

	getIdResource(): string | undefined {
		return this.id_resource;
	}
}
