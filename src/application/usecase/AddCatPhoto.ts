import ImageRepoInterface from "../../infra/repositories_interface/ImageRepoInterface";

export default class AddCatPhoto{
    constructor(readonly imageRepoInterface : ImageRepoInterface){}
    async execute(cat_id: string, catPhotoURL : string): Promise<void> {
        return await this.imageRepoInterface.addPhoto(cat_id, catPhotoURL);
    }
}