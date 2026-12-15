export default interface PhotoRepoInterface {
	save(file: any): Promise<string>;
	get(name: string): Promise<string>;
}
