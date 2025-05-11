import Cat, { RegisterCat } from "../entities/Cat";

export default interface CatRepoInterface{
    create(cat: RegisterCat): Promise<string>;
    delete(id: string): Promise<void>;
    getAll(id_bowl: string): Promise<Cat[]>
    findById(id: string): Promise<Cat>; // void por enquanto, tenho que ver oq retornar
}