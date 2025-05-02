import { OwnerCadastro } from "../../domain/entities/Owner";
import OwnerRepoInterface from "../../domain/repositories_interface/OwnerRepoInterface";

export default class CreateOwner{
    constructor(readonly ownerRepoInterface: OwnerRepoInterface){}
    async execute(ownerCadastro: OwnerCadastro): Promise<string> {
        return await this.ownerRepoInterface.create(ownerCadastro);
    }
}