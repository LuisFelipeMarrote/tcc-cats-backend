export interface IBowl {
	typeOfFood: string;
	location: string;
	id_owner: string;
	id_hardware: string;
}

export function CreateBowlByIBowl(iBowl: IBowl, id: string): Bowl {
	return new Bowl(id, iBowl.typeOfFood, iBowl.location, iBowl.id_owner, iBowl.id_hardware);
}

export class RegisterBowl implements IBowl {
	private _typeOfFood: string;
	private _location: string;
	private _id_owner: string;
	private _id_hardware: string;

	constructor(typeOfFood: string, location: string, id_owner: string, id_hardware: string) {
		this._typeOfFood = typeOfFood;
		this._location = location;
		this._id_owner = id_owner;
		this._id_hardware = id_hardware;
	}

	get typeOfFood(): string {
		return this._typeOfFood;
	}

	get location(): string {
		return this._location;
	}

	get id_owner(): string {
		return this._id_owner;
	}

	get id_hardware(): string {
		return this._id_hardware;
	}

	getIBowl(): IBowl {
		return {
			typeOfFood: this._typeOfFood,
			location: this._location,
			id_owner: this._id_owner,
			id_hardware: this._id_hardware,
		};
	}
}

export default class Bowl implements IBowl {
	private _id: string;
	private _typeOfFood: string;
	private _location: string;
	private _id_owner: string;
	private _id_hardware: string;

	constructor(
		id: string,
		typeOfFood: string,
		location: string,
		id_owner: string,
		id_hardware: string,
	) {
		this._id = id;
		this._typeOfFood = typeOfFood;
		this._location = location;
		this._id_owner = id_owner;
		this._id_hardware = id_hardware;
	}

	get id() {
		return this._id;
	}

	get typeOfFood() {
		return this._typeOfFood;
	}

	get location() {
		return this._location;
	}

	get id_owner() {
		return this._id_owner;
	}

	get id_hardware(): string {
		return this._id_hardware;
	}

	changeTypeOfFood(typeOfFood: string) {
		this._typeOfFood = typeOfFood;
	}
}
