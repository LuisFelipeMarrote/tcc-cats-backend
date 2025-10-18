import Log from "../../domain/entities/Log";

export interface PhotoLogMapperInterface {
	toPersistence(log: Log): any;
	fromPersistence(document: any): Log;
}

export default class PhotoLogMapper {
	constructor() {}

	toPersistence(log: Log): any {
		return {
			path: log.getPath(),
			id_owner: log.getIdOwner(),
			status: log.getStatus(),
			id_resource: log.getIdResource(),
			date: log.getDate(),
			id: log.getId(),
		};
	}

	fromPersistence(document: any): Log {
		const log = new Log(
			document.path,
			document.id_owner,
			document.status,
			document.date,
			document._id,
		);
		if (document.id_resource) log.setIdResource(document.id_resource);
		return log;
	}
}
