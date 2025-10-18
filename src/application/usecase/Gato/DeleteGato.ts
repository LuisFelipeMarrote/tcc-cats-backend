import GatoRepoInterface from "../../../infra/repositories_interface/GatoRepoInterface";

export default class DeleteGato {
	private gatoRepo: GatoRepoInterface;

	constructor(gatoRepo: GatoRepoInterface) {
		this.gatoRepo = gatoRepo;
	}

	async execute(id: string): Promise<void> {
		return await this.gatoRepo.delete(id);
	}
}
