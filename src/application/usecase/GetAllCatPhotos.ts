import ImageRepoInterface from "../../infra/repositories_interface/ImageRepoInterface";
import * as fs from "fs";

export default class GetAllCatPhotos{
    constructor(readonly imageRepoInterface: ImageRepoInterface){}
    async execute(id_owner: string): Promise<Map<Buffer, string>> {
        const photos = await this.imageRepoInterface.getAllPhotosByOwnerId(id_owner);

        const sampleImageBuffers = new Map<Buffer, string>();

        photos.forEach((id, path) => {
            try {
                // Read the file. If it's truly empty or non-existent,
                // fs.readFileSync will throw, or return an empty buffer.
                if(!path){
                    sampleImageBuffers.set(Buffer.from(''), id); 
                } else {
                    const buffer = fs.readFileSync(path);
                    sampleImageBuffers.set(buffer, id);
                }
            } catch (error) {
                console.warn(`Warning: Could not read sample file ${path}. Sending an empty buffer.`);
                sampleImageBuffers.set(Buffer.from(''), id); // Send an empty buffer for failed reads
            }
        })
    
        return sampleImageBuffers;
    }
}