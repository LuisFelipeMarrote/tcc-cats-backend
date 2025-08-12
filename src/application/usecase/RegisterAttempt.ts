import CatRepoInterface from "../../infra/repositories_interface/CatRepoInterface";

export default class RegisterAttempt {
    
    constructor(readonly catRepo: CatRepoInterface) {}

    async execute(cat_id: string) {
        await this.catRepo.updateAttempt(cat_id);
    }
}