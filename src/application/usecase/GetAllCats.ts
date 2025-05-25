import Cat from "../../domain/entities/Cat";
import CatRepoInterface from "../../domain/repositories_interface/CatRepoInterface";

export default class GetAllCats{
    constructor(readonly catRepoInterface: CatRepoInterface){}
    async execute(id_owner: string): Promise<Cat[]> {
        return await this.catRepoInterface.getAll(id_owner);
    }
}