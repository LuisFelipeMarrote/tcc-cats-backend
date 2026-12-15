import Access from "../../domain/entities/Access";

export interface AccessMapperInterface {
	toPersistence(access: Access): any;
	fromPersistence(document: any): Access;
	// toWeb(gato: Gato): any;
}

export default class AccessMapper {
	constructor() {}

	toPersistence(access: Access): any {
		return {
			id: access.getId(),
			id_gato: access.getIdGato(),
			id_bowl: access.getIdBowl(),
			id_rule: access.getIdRule(),
			id_owner: access.getIdOwner(),
			lastRegister: access.getLastRegister(),
		};
	}

	fromPersistence(document: any): Access {
		return new Access(
			document.id_gato,
			document.id_bowl,
			document.id_rule,
			document.id_owner,
			document.lastRegister,
			document._id,
		);
	}

	// toWeb(gato: Gato): any {
	//     return {
	//         id: gato.getId(),
	//         name: gato.getName(),
	//         age: gato.getAge(),
	//         id_bowl: gato.getIdBowl(),
	//         id_owner: gato.getIdOwner(),
	//     };
	// }
}
