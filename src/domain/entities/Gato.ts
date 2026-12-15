// missing rules
export default class Gato {
	private id: string | undefined;
	private name: string;
	private age: string;
	private id_owner: string;

	constructor(name: string, age: string, id_owner: string, id?: string) {
		this.name = name;
		this.age = age;
		this.id_owner = id_owner;
		this.id = id;
	}

	setId(id: string): void {
		this.id = id;
	}

	getId() {
		return this.id;
	}

	getName() {
		return this.name;
	}

	getAge() {
		return this.age;
	}

	getIdOwner() {
		return this.id_owner;
	}
}
