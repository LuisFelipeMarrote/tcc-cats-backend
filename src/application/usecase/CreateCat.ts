import { CatCreateDTO } from "../../domain/entities/Cat";
import CatRepoInterface from "../../infra/repositories_interface/CatRepoInterface";

export default class CreateCat{
    constructor(readonly catRepoInterface: CatRepoInterface){}
    async execute(catCreateDTO: CatCreateDTO): Promise<string> {
        return await this.catRepoInterface.create(catCreateDTO);
    }
}