import AuthenticationRepoInterface from "../../infra/repositories_interface/AuthenticationRepoInterface";
import ImageRepoInterface from "../../infra/repositories_interface/ImageRepoInterface";
import PhotoRepoInterface from "../../infra/repositories_interface/PhotoRepoInterface";
import Authentication from "./Authentication";
import GetAllPetPhotos from "./GetAllCatPhotos";

/**
 * log
 * authenticantion
 * authorization
 */
// the log is working i just need to alter the python script to recive an buffer instead of an path.
export default class OpenContainer {
    constructor(readonly storage: PhotoRepoInterface, readonly petImageRepo: ImageRepoInterface, readonly authenticantion: AuthenticationRepoInterface) {}

    async execute(file: any, owner_id: string): Promise<Buffer> {
        await this.storage.save(file);
        const getAllPetPhotos = new GetAllPetPhotos(this.petImageRepo)
        const photosBuffered: Buffer[] = await getAllPetPhotos.execute(owner_id);
        const auth = new Authentication(this.authenticantion);
        const index = await auth.execute(file.buffer, photosBuffered);
        if(!index) throw new Error("Index is NaN");
        // authorization 
        return photosBuffered[index];
    }

}