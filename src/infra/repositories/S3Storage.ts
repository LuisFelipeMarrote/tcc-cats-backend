import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import PhotoRepoInterface from "../repositories_interface/PhotoRepoInterface";
import dotenv from "dotenv";

dotenv.config()

export default class S3Storage implements PhotoRepoInterface{
    
    #bucketName: string; 
    #bucketRegion: string; 
    #accessKey: string; 
    #secretAccess_key: string; 

    constructor() {
        this.#bucketName= String(process.env.BUCKET_NAME);
        this.#bucketRegion = String(process.env.BUCKET_REGION);
        this.#accessKey= String(process.env.ACCESS_KEY);
        this.#secretAccess_key = String(process.env.SECRET_ACCESS_KEY);
    }

    async save(file: any): Promise<void> {
        const s3Cliente = new S3Client({
            credentials: {
                accessKeyId: this.#accessKey,
                secretAccessKey: this.#secretAccess_key,
            },
            region: this.#bucketRegion,
        });

        const date = new Date()

        const input = {
            Bucket: this.#bucketName,
            Key: `${date.getTime()}`,
            Body: file.buffer,
            ContentType: file.mimetype,
        }

        const insertCommand = new PutObjectCommand(input);

        const result = await s3Cliente.send(insertCommand);

        if(result.$metadata.httpStatusCode !== 200) throw new Error(`Couldn't log the photo, error: ${result.$metadata.httpStatusCode}`); 

        return;
    }

}