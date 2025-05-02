import Owner from "../../domain/entities/Owner";
import OwnerRepoInterface from "../../domain/repositories_interface/OwnerRepoInterface";

export default class GetOwner{
    constructor(readonly ownerRepoInterface: OwnerRepoInterface){}
    async execute(email: string): Promise<Owner>{
        return await this.ownerRepoInterface.findByEmail(email);
    }
}