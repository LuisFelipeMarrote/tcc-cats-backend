import mongoose from "mongoose";
import Cat, { CreateCatByICat, ICat, RegisterCat } from "../../domain/entities/Cat";
import CatRepoInterface from "../../domain/repositories_interface/CatRepoInterface";

const CatSchema = new mongoose.Schema<ICat>({
    name: { type: String, required: true },
    age: { type: String, required: true },
    id_bowl: { type: String, required: true },
});

export default class CatRepo implements CatRepoInterface{

    model: mongoose.Model<ICat>;

    constructor(connection : mongoose.Mongoose){
        this.model = connection.model('Cat', CatSchema);
    }

    async getAll(id_bowl: string): Promise<Cat[]> {
        return await this.model.find({id_bowl: id_bowl});
    }

    async create(cat: RegisterCat): Promise<string>{
        const result = await this.model.insertOne(cat.getICat());
        if (!result) throw new Error("Couldn't create a bowl.")
        return result.id;
    };

    async delete(id: string): Promise<void>{
        await this.model.findByIdAndDelete({_id: id});
    };
    
    async findById(id: string): Promise<Cat>{
        const data = await this.model.findById({_id: id}) // nao sei se é o melhor metodo, mas foi isso 
        if (!data) throw new Error("Can't find document");
        return CreateCatByICat(data, data._id.toString());
    };
}