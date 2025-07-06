import ImageRepoInterface from "../../infra/repositories_interface/ImageRepoInterface";
import * as fs from "fs";

export default class GetAllCatPhotos{
    constructor(readonly imageRepoInterface: ImageRepoInterface){}
    async execute(id_owner: string): Promise<Buffer[]> {
        const photos = await this.imageRepoInterface.getAllPhotosByOwnerId(id_owner);

        const sampleImageBuffers: Buffer[] = [];

        photos.forEach((path) => {
            try {
                // Read the file. If it's truly empty or non-existent,
                // fs.readFileSync will throw, or return an empty buffer.
                if(!path){
                    sampleImageBuffers.push(Buffer.from('')); 
                } else {
                    const buffer = fs.readFileSync(path);
                    sampleImageBuffers.push(buffer);
                }
            } catch (error) {
                console.warn(`Warning: Could not read sample file ${path}. Sending an empty buffer.`);
                sampleImageBuffers.push(Buffer.from('')); // Send an empty buffer for failed reads
            }
        })
    
        return sampleImageBuffers;
    }
}