import Cat, { CatCreateDTO } from "../entities/Cat";

export default interface CatRepoInterface{
    addPhoto(id: string, photoURL: string): Promise<void>;
    create(catCreateDTO: CatCreateDTO): Promise<string>;
    delete(id: string): Promise<void>;
    getAll(id_owner: string): Promise<Cat[]>
    findById(id: string): Promise<Cat>; // void por enquanto, tenho que ver oq retornar
}