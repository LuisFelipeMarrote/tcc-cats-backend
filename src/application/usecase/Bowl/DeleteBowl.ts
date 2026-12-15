import BowlRepoInterface from "../../../infra/repositories_interface/BowlRepoInterface";

export default class DeleteBowl {
	constructor(readonly bowlRepoInterface: BowlRepoInterface) {}
	async execute(id_owner: string, id: string): Promise<void> {
		return await this.bowlRepoInterface.delete(id_owner, id);
	}
}
