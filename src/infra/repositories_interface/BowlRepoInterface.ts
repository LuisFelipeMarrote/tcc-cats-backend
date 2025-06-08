import Bowl, { RegisterBowl } from "../../domain/entities/Bowl";


export default interface BowlRepoInterface{
    create(bowl: RegisterBowl): Promise<string>;
    delete(id: string): Promise<void>;
    getAll(id_owner: string): Promise<Bowl[]>
    findById(id: string): Promise<Bowl>; // void por enquanto, tenho que ver oq retornar
}