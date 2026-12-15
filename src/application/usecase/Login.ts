import Owner from "../../domain/entities/Owner";
import OwnerRepoInterface from "../../infra/repositories_interface/OwnerRepoInterface";

export default class Login{
    constructor(readonly ownerRepoInterface: OwnerRepoInterface){}
    async execute(email: string, password: string): Promise<Owner>{
        return await this.ownerRepoInterface.findByEmailandPassword(email, password);
    }
}