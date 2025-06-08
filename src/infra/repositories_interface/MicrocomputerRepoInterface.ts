import Microcomputer from "../../domain/entities/Microcomputer";

export default interface MicrocomputerRepoInterface{
    create(microcomputer: Microcomputer): void;
    delete(id: string): void;
    getById(id: string): void; // void por enquanto, tenho que ver oq retornar
}