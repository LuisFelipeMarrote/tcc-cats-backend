import Gato from "../../../domain/entities/Gato";
import GatoMapper, { GatoMapperInterface } from "../../../infra/mapper/GatoMapper";
import GatoRepoInterface from "../../../infra/repositories_interface/GatoRepoInterface";

export default class UpdateGato {
	private mapper: GatoMapperInterface;
	private gatoRepo: GatoRepoInterface;

	constructor(gatoRepo: GatoRepoInterface) {
		this.gatoRepo = gatoRepo;
		this.mapper = new GatoMapper();
	}

	async execute(data: any): Promise<any> {
		const gato = new Gato(data.name, data.age, data.id_owner, data.id);
		const newGato: Gato = await this.gatoRepo.update(gato);
		return this.mapper.toWeb(newGato);
	}
}
