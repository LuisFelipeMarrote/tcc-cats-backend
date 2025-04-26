import Owner from "../entities/Owner";

export default interface OwnerRepoInterface{
    create(owner: Owner): void;
    delete(id: string): void;
    findByEmail(email: string): void; // void por enquanto, tenho que ver oq retornar
    getById(id: string): void; // void por enquanto, tenho que ver oq retornar
}