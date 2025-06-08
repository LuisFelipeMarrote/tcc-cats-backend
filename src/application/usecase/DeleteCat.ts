import CatRepoInterface from "../../infra/repositories_interface/CatRepoInterface";


export default class DeleteCat{
    constructor(readonly catRepoInterface: CatRepoInterface){}
    async execute(id: string): Promise<void> {
        return await this.catRepoInterface.delete(id);
    }
}