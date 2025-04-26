import MicrocomputerRepoInterface from "../../domain/repositories_interface/MicrocomputerRepoInterface";

export default class Authorization{
    constructor(readonly microcomputeRepoInterface: MicrocomputerRepoInterface){}
    execute(){
        // this.microcomputeRepoInterface.getById();
    };
}