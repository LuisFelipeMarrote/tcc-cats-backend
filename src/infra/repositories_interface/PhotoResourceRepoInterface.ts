import Photo from "../../domain/entities/Photo";

export default interface PhotoResourceRepoInterface {
	create(photo: Photo): Promise<string>;
	findByResourceId(id_resource: string): Promise<Photo | null>;
}
