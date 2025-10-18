import AuthenticationRepoInterface from "../../infra/repositories_interface/AuthenticationRepoInterface";
import GatoRepoInterface from "../../infra/repositories_interface/GatoRepoInterface";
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
	constructor(
		readonly photoRepo: PhotoRepoInterface,
		readonly imageRepo: ImageRepoInterface,
		readonly authenticantion: AuthenticationRepoInterface,
		readonly gatoRepo: GatoRepoInterface,
	) {}

	async execute(file: any, owner_id: string): Promise<Buffer> {
		// await this.photoRepo.save(file);
		const getAllPetPhotos = new GetAllPetPhotos(this.imageRepo);
		const mapPhotosIds: Map<Buffer, string> = await getAllPetPhotos.execute(owner_id);
		const auth = new Authentication(this.authenticantion);
		const photoArray: Buffer[] = Array.from(mapPhotosIds.keys());
		const buffer = await auth.execute(file.buffer, photoArray);
		if (!buffer) throw new Error("No matches!");
		// const registerAttempt = new RegisterAttempt(this.gatoRepo);
		const cat_id: string | undefined = mapPhotosIds.get(buffer);
		if (!cat_id) throw new Error("No matches!");
		// await registerAttempt.execute(cat_id);
		// authorization
		return buffer;
	}
}
