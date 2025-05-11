import { RegisterBowl } from "../../domain/entities/Bowl";
import BowlRepoInterface from "../../domain/repositories_interface/BowlRepoInterface";

export default class CreateBowl{
    constructor(readonly bowlRepoInterface: BowlRepoInterface){}
    async execute(registerBowl: RegisterBowl): Promise<string> {
        return await this.bowlRepoInterface.create(registerBowl);
    }
}