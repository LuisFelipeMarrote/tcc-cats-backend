import mongoose from "mongoose";
import { IRule } from "../../domain/entities/Rule";
import RuleRepoInterface from "../repositories_interface/RuleRepoInterface";

export const RuleSchema = new mongoose.Schema<IRule>({
    window: { type: Object, required: true },
    maxWindowsPerDay: { type: Number, required: true },
    id_cat: { type: String, required: true },
    id_bowl: { type: String, required: true },
});

export default class RuleRepo implements RuleRepoInterface{

    model: mongoose.Model<IRule>;

    constructor(connection : mongoose.Mongoose){
        this.model = connection.model('Rule', RuleSchema);
    }

    async create(rule: IRule): Promise<string | null> {
        const result = await this.model.insertOne(rule);
        if (!result) return null;
        return result.id;
    };

    async getByCatId(id_cat: string): Promise<(any | null)[]> {
        const documents = await this.model.find({id_cat: id_cat});
        return documents;
    }
    
    async find(id_cat: string, id_bowl: string): Promise<any | null> {
        const document = await this.model.findOne({id_cat: id_cat, id_bowl: id_bowl});
        if(!document) return null;
        return document;
    }

    async update(rule: any, id: string): Promise<any | null>{
        const document = await this.model.findByIdAndUpdate({_id: id}, {$set: rule}, { new: true });
        if (!document) return null;
        return document;
    };

    async delete(id: string): Promise<void>{
        const document = await this.model.findByIdAndDelete({_id: id});
        if(!document) throw new Error("Couldn't delete the rule document.");
    };
}