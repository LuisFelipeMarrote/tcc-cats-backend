import mongoose from "mongoose";
import Bowl, { CreateBowlByIBowl, IBowl, RegisterBowl } from "../../domain/entities/Bowl";
import BowlRepoInterface from "../../domain/repositories_interface/BowlRepoInterface";

const BowlSchema = new mongoose.Schema<IBowl>({
    typeOfFood: { type: String, required: true },
    location: { type: String, required: true },
    id_owner: { type: String, required: true },
});

export default class BowlRepo implements BowlRepoInterface{

    model: mongoose.Model<IBowl>;

    constructor(connection : mongoose.Mongoose){
        this.model = connection.model('Bowl', BowlSchema);
    }

    async getAll(id_owner: string): Promise<Bowl[]> {
        return await this.model.find({id_owner: id_owner});
    }

    async create(bowl: RegisterBowl): Promise<string>{
        const result = await this.model.insertOne(bowl.getIBowl());
        if (!result) throw new Error("Couldn't create a bowl.")
        return result.id;
    };

    async delete(id: string): Promise<void>{
        await this.model.findByIdAndDelete({_id: id});
    };
    
    async findById(id: string): Promise<Bowl>{
        const data = await this.model.findById({_id: id}) // nao sei se é o melhor metodo, mas foi isso 
        if (!data) throw new Error("Can't find document");
        return CreateBowlByIBowl(data, data._id.toString());
    };
}