import { GetObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import PhotoRepoInterface from "../repositories_interface/PhotoRepoInterface";
import dotenv from "dotenv";
import sharp from "sharp";

dotenv.config();

export default class S3Storage implements PhotoRepoInterface {
	#bucketName: string;
	#bucketRegion: string;
	#accessKey: string;
	#secretAccess_key: string;
	#s3Cliente: S3Client;

	constructor() {
		this.#bucketName = String(process.env.BUCKET_NAME);
		this.#bucketRegion = String(process.env.BUCKET_REGION);
		this.#accessKey = String(process.env.ACCESS_KEY);
		this.#secretAccess_key = String(process.env.SECRET_ACCESS_KEY);
		this.#s3Cliente = new S3Client({
			credentials: {
				accessKeyId: this.#accessKey,
				secretAccessKey: this.#secretAccess_key,
			},
			region: this.#bucketRegion,
		});
	}

	async save(file: any): Promise<string> {
		const date = new Date();
		const fileBuffer = await sharp(file.buffer)
			.resize({ height: 720, width: 720, fit: "contain" })
			.toBuffer();
		const input = {
			Bucket: this.#bucketName,
			Key: `${date.getTime()}`,
			Body: fileBuffer,
			ContentType: file.mimetype,
		};

		const insertCommand = new PutObjectCommand(input);

		const result = await this.#s3Cliente.send(insertCommand);

		if (result.$metadata.httpStatusCode !== 200)
			throw new Error(`Couldn't log the photo, error: ${result.$metadata.httpStatusCode}`);

		return `${date.getTime()}`;
	}

	async get(name: string): Promise<string> {
		const url = await getSignedUrl(
			this.#s3Cliente,
			new GetObjectCommand({
				Bucket: this.#bucketName,
				Key: name,
			}),
			{ expiresIn: 3600 }, // 1 hour
		);
		return url;
	}
}
