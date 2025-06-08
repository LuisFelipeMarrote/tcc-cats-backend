import Cat from "../../domain/entities/Cat";
import CatRepoInterface from "../../infra/repositories_interface/CatRepoInterface";

export default class GetAllCats{
    constructor(readonly catRepoInterface: CatRepoInterface){}
    async execute(id_owner: string): Promise<Cat[] | null> {
        return await this.catRepoInterface.getAll(id_owner);
    }
}