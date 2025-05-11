import Bowl from "../../domain/entities/Bowl";
import BowlRepoInterface from "../../domain/repositories_interface/BowlRepoInterface";

export default class GetAllBowls{
    constructor(readonly bowlRepoInterface: BowlRepoInterface){}
    async execute(id_owner: string): Promise<Bowl[]> {
        return await this.bowlRepoInterface.getAll(id_owner);
    }
}