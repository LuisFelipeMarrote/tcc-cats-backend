import Rule from "../../domain/entities/Rule";

export default class RuleMapper {
    static fromDTOtoDomain(raw: any): Rule {
        return new Rule(raw.window, raw.maxWindowsPerDay, raw.id_cat, raw.id_bowl);
    }

    static fromPersistencetoDomain(ruleDocument: any): Rule | null {
        if(ruleDocument.window == undefined || 
        ruleDocument.maxWindowsPerDay == undefined ||
        ruleDocument.id_cat == undefined ||
        ruleDocument.id_bowl == undefined
        ) return null;
        return new Rule(ruleDocument.window, ruleDocument.maxWindowsPerDay, ruleDocument.id_cat, ruleDocument.id_bowl);
    }

    static fromPersistencetoWeb(ruleDocument: any): any {
        return {
            window: ruleDocument.window.value,
            maxWindowsPerDay: ruleDocument.maxWindowsPerDay,
            id_cat: ruleDocument.id_cat,
            id_bowl: ruleDocument.id_bowl,
        };
    }
    
    static toPersistence(rule: Rule): any {
        return {
            window: rule.window,
            maxWindowsPerDay: rule.maxWindowsPerDay,
            id_cat: rule.id_cat,
            id_bowl: rule.id_bowl,
        };
    }
}