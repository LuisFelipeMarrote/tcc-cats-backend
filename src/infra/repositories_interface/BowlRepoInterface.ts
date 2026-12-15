import Bowl, { RegisterBowl } from "../../domain/entities/Bowl";

export default interface BowlRepoInterface {
	create(bowl: RegisterBowl): Promise<string>;
	getAll(id_owner: string): Promise<Bowl[]>;
	findById(id: string): Promise<Bowl>; // void por enquanto, tenho que ver oq retornar
	findByIdHardware(id_hardware: string): Promise<Bowl>;
	update(id: string, bowl: RegisterBowl): Promise<void>;
	delete(id_owner: string, id: string): Promise<void>;
}
