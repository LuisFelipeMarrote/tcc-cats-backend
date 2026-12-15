import Access from "../../domain/entities/Access";

export default interface AuthAccessRepoInterface {
	create(access: Access): Promise<string>;
	findByIdBowl(id_bowl: string): Promise<Access[] | null>;
	findByIdBowlAndIdGato(id_bowl: string, id_gato: string): Promise<Access | null>;
	getAll(id_owner: string): Promise<Access[]>;
	update(access: Access): Promise<void>;
	delete(id: string): Promise<void>;
	deleteByIdGato(id_gato: string): Promise<void>;
	deleteByIdBowl(id_bowl: string): Promise<void>;
	deleteByIdRule(id_rule: string): Promise<void>;
}
