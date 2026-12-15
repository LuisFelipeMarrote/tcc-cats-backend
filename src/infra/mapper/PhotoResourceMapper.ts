import Photo from "../../domain/entities/Photo";

export interface PhotoResourceMapperInterface {
	toPersistence(photo: Photo): any;
	fromPersistence(document: any): Photo;
}

export default class PhotoResourceMapper {
	constructor() {}

	toPersistence(photo: Photo): any {
		return {
			path: photo.getPath(),
			format: photo.getFormat(),
			id_resource: photo.getIdResource(),
			date: photo.getDate(),
			id: photo.getId(),
		};
	}

	fromPersistence(document: any): Photo {
		const photo = new Photo(
			document.path,
			document.format,
			document.id_resource,
			document.date,
			document.id,
		);
		return photo;
	}
}
