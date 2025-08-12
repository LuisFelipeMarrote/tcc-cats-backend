import Cat, { CatCreateDTO, CatUpdateDTO } from "../../domain/entities/Cat";

export default interface CatRepoInterface{
    create(catCreateDTO: CatCreateDTO): Promise<string>;
    findById(id: string): Promise<Cat>; // void por enquanto, tenho que ver oq retornar
    getAll(id_owner: string): Promise<Cat[] | null>
    update(catUpdateDTO: CatUpdateDTO, id: string): Promise<Cat>;
    updateAttempt(id_cat: string): Promise<void>;
    delete(id: string): Promise<void>;
}