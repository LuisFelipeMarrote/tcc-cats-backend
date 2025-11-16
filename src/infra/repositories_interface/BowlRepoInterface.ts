import Bowl, { RegisterBowl } from "../../domain/entities/Bowl";

export default interface BowlRepoInterface {
	create(bowl: RegisterBowl): Promise<string>;
	getAll(id_owner: string): Promise<Bowl[]>;
	findById(id: string): Promise<Bowl>; // void por enquanto, tenho que ver oq retornar
	delete(id_owner: string, id: string): Promise<void>;
}
