import RuleMapper from "../../../infra/mapper/RuleMapper";
import RuleRepoInterface from "../../../infra/repositories_interface/RuleRepoInterface";

export type RuleGetDTO = {
    "id_cat": string,
    "id_bowl": string,
}   

export default class GetRule{
    constructor(readonly ruleRepoInterface: RuleRepoInterface){}
    async execute(ruleGetDTO: RuleGetDTO): Promise<any> {
        if(!ruleGetDTO.id_cat || !ruleGetDTO.id_bowl) throw new Error("Missing cat or bowl id");
        const persistedRule: any | null = await this.ruleRepoInterface.find(ruleGetDTO.id_cat, ruleGetDTO.id_bowl);
        if(!persistedRule) throw new Error("There isn't a persisted rule for this cat and bowl");
        return RuleMapper.fromPersistencetoWeb(persistedRule);
    }
}



