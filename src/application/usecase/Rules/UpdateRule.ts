import Rule from "../../../domain/entities/Rule";
import RuleMapper from "../../../infra/mapper/RuleMapper";
import RuleRepoInterface from "../../../infra/repositories_interface/RuleRepoInterface";

export type RuleUpdateDTO = {
    "id": string,
    "window": number,
    "maxWindowsPerDay": number,
    "id_cat": string,
    "id_bowl": string,
}   

export default class UpdateRule{
    constructor(readonly ruleRepoInterface: RuleRepoInterface){}
    async execute(ruleUpdateDTO: RuleUpdateDTO): Promise<any> {
        const rule: Rule = RuleMapper.fromDTOtoDomain(ruleUpdateDTO);
        const result = await this.ruleRepoInterface.update(RuleMapper.toPersistence(rule), ruleUpdateDTO.id);
        if (!result) throw new Error("Error persisting rule");
        return RuleMapper.fromPersistencetoWeb(result);
    }
}


