import CatRepoInterface from "../../domain/repositories_interface/CatRepoInterface";

export default class AddCatPhoto{
    constructor(readonly catRepoInterface: CatRepoInterface){}
    async execute(cat_id: string, catPhotoURL : string): Promise<void> {
        return await this.catRepoInterface.addPhoto(cat_id, catPhotoURL);
    }
}