export default class Access {
	private id: string | undefined;
	private id_gato: string;
	private id_bowl: string;
	private id_rule: string;
	private id_owner: string;
	private lastRegister: Date | undefined;

	constructor(
		id_gato: string,
		id_bowl: string,
		id_rule: string,
		id_owner: string,
		lastRegister?: Date,
		id?: string,
	) {
		this.id_gato = id_gato;
		this.id_bowl = id_bowl;
		this.id_rule = id_rule;
		this.id_owner = id_owner;
		this.lastRegister = lastRegister;
		this.id = id;
	}

	getId() {
		return this.id;
	}

	/// hmm sei nao
	updateLastRegister(register: Date) {
		if (!this.lastRegister || this.lastRegister < register) {
			this.lastRegister = register;
		}
	}

	getLastRegister() {
		return this.lastRegister;
	}

	getIdGato() {
		return this.id_gato;
	}

	getIdBowl() {
		return this.id_bowl;
	}

	getIdRule() {
		return this.id_rule;
	}

	getIdOwner() {
		return this.id_owner;
	}
}
