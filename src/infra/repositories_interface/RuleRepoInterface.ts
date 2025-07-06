import { IRule } from "../../domain/entities/Rule";

export default interface RuleRepoInterface{
    create(rule: IRule): Promise<string | null>;
    getByCatId(id_cat: string): Promise<(any | null)[]>;
    find(id_cat: string, id_bowl: string): Promise<any | null>;
    update(rule: any, id: string): Promise<any | null>;
    delete(id: string): Promise<void>;
}