import Cat, { CatUpdateDTO } from "../../domain/entities/Cat";
import CatRepoInterface from "../../infra/repositories_interface/CatRepoInterface";

export default class UpdateCat{
    constructor(readonly catRepoInterface: CatRepoInterface){}
    async execute(catUpdateDTO: CatUpdateDTO, id: string): Promise<Cat> {
        return await this.catRepoInterface.update(catUpdateDTO, id);
    }
}