import { OwnerCreateDTO } from "../../domain/entities/Owner";
import OwnerRepoInterface from "../../infra/repositories_interface/OwnerRepoInterface";


export default class CreateOwner{
    constructor(readonly ownerRepoInterface: OwnerRepoInterface){}
    async execute(ownerCreateDTO: OwnerCreateDTO): Promise<string> {
        return await this.ownerRepoInterface.create(ownerCreateDTO);
    }
}