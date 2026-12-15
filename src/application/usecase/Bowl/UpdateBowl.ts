import { RegisterBowl } from "../../../domain/entities/Bowl";
import BowlRepoInterface from "../../../infra/repositories_interface/BowlRepoInterface";

export default class UpdateBowl {
	constructor(readonly bowlRepoInterface: BowlRepoInterface) {}
	async execute(id: string, registerBowl: RegisterBowl): Promise<void> {
		return await this.bowlRepoInterface.update(id, registerBowl);
	}
}
