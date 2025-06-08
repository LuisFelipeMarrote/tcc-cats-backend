import Cat from "../../domain/entities/Cat";
import CatRepoInterface from "../../infra/repositories_interface/CatRepoInterface";

export default class GetCatById{
    constructor(readonly catRepoInterface: CatRepoInterface){}
    async execute(id_cat: string): Promise<Cat> {
        return await this.catRepoInterface.findById(id_cat);
    }
}