import mongoose from "mongoose";
import Cat, { CreateCatByICat, ICat, CatCreateDTO } from "../../domain/entities/Cat";
import CatRepoInterface from "../../domain/repositories_interface/CatRepoInterface";

const CatSchema = new mongoose.Schema<ICat>({
    name: { type: String, required: true },
    age: { type: String, required: true },
    id_bowl: { type: String, required: true },
    id_owner: { type: String, required: true },
    photo: { type: String, required: false },
});

export default class CatRepo implements CatRepoInterface{

    model: mongoose.Model<ICat>;

    constructor(connection : mongoose.Mongoose){
        this.model = connection.model('Cat', CatSchema);
    }

    async addPhoto(id: string, photoURL: string): Promise<void> {
        await this.model.updateOne({_id: id}, {$set: {photo: photoURL}});
    }

    async getAll(id_owner: string): Promise<Cat[]> {
        return await this.model.find({id_owner: id_owner});
    }

    async create(catCreateDTO: CatCreateDTO): Promise<string>{
        const result = await this.model.insertOne(catCreateDTO);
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