import { RegisterCat } from "../../domain/entities/Cat";
import CatRepoInterface from "../../domain/repositories_interface/CatRepoInterface";

export default class CreateCat{
    constructor(readonly catRepoInterface: CatRepoInterface){}
    async execute(registerCat: RegisterCat): Promise<string> {
        return await this.catRepoInterface.create(registerCat);
    }
}