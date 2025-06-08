import ImageRepoInterface from "../../infra/repositories_interface/ImageRepoInterface";

export default class UpdateCatPhoto{
    constructor(readonly imageRepoInterface : ImageRepoInterface){}
    async execute(cat_id: string, catPhotoURL: string): Promise<string | null> {
        return await this.imageRepoInterface.updatePhoto(cat_id, catPhotoURL);
    }
}