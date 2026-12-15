import Gato from "../../domain/entities/Gato";

export interface GatoMapperInterface {
	toPersistence(gato: Gato): any;
	fromPersistence(document: any): Gato;
	toWeb(gato: Gato): any;
}

export default class GatoMapper {
	constructor() {}

	toPersistence(gato: Gato): any {
		return {
			name: gato.getName(),
			age: gato.getAge(),
			id_owner: gato.getIdOwner(),
		};
	}

	fromPersistence(document: any): Gato {
		return new Gato(document.name, document.age, document.id_owner, document._id);
	}

	toWeb(gato: Gato): any {
		return {
			id: gato.getId(),
			name: gato.getName(),
			age: gato.getAge(),
			id_owner: gato.getIdOwner(),
		};
	}
}
