import Gato from "../../../domain/entities/Gato";
import GatoRepoInterface from "../../../infra/repositories_interface/GatoRepoInterface";

export default class CreateGato {
	constructor(readonly gatoRepoInterface: GatoRepoInterface) {}
	async execute(data: any): Promise<string> {
		const gato = new Gato(data.name, data.age, data.id_owner);
		return await this.gatoRepoInterface.create(gato);
	}
}
