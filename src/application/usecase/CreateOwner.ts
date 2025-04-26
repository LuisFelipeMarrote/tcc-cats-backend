import Owner from "../../domain/entities/Owner";
import OwnerRepoInterface from "../../domain/repositories_interface/OwnerRepoInterface";

export default class CreateOwner{
    constructor(readonly ownerRepoInterface: OwnerRepoInterface){}
    execute(owner: Owner){
        this.ownerRepoInterface.create(owner);
    }
}