import Rule from "../../../domain/entities/Rule";
import RuleMapper from "../../../infra/mapper/RuleMapper";
import RuleRepoInterface from "../../../infra/repositories_interface/RuleRepoInterface";

export type RuleCreateDTO = {
    "window": number,
    "maxWindowsPerDay": number,
    "id_cat": string,
    "id_bowl": string,
}   

export default class CreateRule{
    constructor(readonly ruleRepoInterface: RuleRepoInterface){}
    async execute(ruleCreateDTO: RuleCreateDTO): Promise<string> {
        const rule: Rule = RuleMapper.fromDTOtoDomain(ruleCreateDTO);
        if(!rule.id_cat || !rule.id_bowl) throw new Error("Missing cat or bowl id");
        const persistedRule: any | null = await this.ruleRepoInterface.find(rule.id_cat, rule.id_bowl);
        if(persistedRule) throw new Error("There is already a persisted rule for this cat and bowl");
        const result = await this.ruleRepoInterface.create(RuleMapper.toPersistence(rule));
        if (!result) throw new Error("Error persisting rule");
        return result;
    }
}


