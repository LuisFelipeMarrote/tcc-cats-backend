import Owner, { OwnerCadastro } from "../entities/Owner";

export default interface OwnerRepoInterface{
    create(owner: OwnerCadastro): Promise<string>;
    delete(id: string): Promise<void>;
    findByEmailandPassword(email: string, password: string): Promise<Owner>; // void por enquanto, tenho que ver oq retornar
    findById(id: string): Promise<Owner>; // void por enquanto, tenho que ver oq retornar
}