import Gato from "../../../domain/entities/Gato";
import GatoMapper, { GatoMapperInterface } from "../../../infra/mapper/GatoMapper";
import GatoRepoInterface from "../../../infra/repositories_interface/GatoRepoInterface";

export default class GetAllGatos {
	private mapper: GatoMapperInterface;

	constructor(readonly gatoRepoInterface: GatoRepoInterface) {
		this.mapper = new GatoMapper();
	}
	async execute(id_owner: string): Promise<any[] | null> {
		const gatos: Gato[] | null = await this.gatoRepoInterface.getAllByOwnerId(id_owner);
		if (!gatos) return null;
		const data = gatos.map((gato) => {
			return this.mapper.toWeb(gato);
		});
		return data;
	}
}
