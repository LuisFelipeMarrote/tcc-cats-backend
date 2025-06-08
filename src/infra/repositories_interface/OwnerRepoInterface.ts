import Owner, { OwnerCreateDTO } from "../../domain/entities/Owner";

export default interface OwnerRepoInterface{
    create(ownerCreateDTO: OwnerCreateDTO): Promise<string>;
    delete(id: string): Promise<void>;
    findByEmailandPassword(email: string, password: string): Promise<Owner>; // void por enquanto, tenho que ver oq retornar
    findById(id: string): Promise<Owner>; // void por enquanto, tenho que ver oq retornar
}