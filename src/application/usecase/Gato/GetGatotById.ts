import Gato from "../../../domain/entities/Gato";
import GatoMapper, { GatoMapperInterface } from "../../../infra/mapper/GatoMapper";
import GatoRepoInterface from "../../../infra/repositories_interface/GatoRepoInterface";

export default class GetGatotById {
	private mapper: GatoMapperInterface;

	constructor(readonly gatoRepoInterface: GatoRepoInterface) {
		this.mapper = new GatoMapper();
	}

	async execute(id: string): Promise<any> {
		const gato: Gato = await this.gatoRepoInterface.findById(id);
		return this.mapper.toWeb(gato);
	}
}
