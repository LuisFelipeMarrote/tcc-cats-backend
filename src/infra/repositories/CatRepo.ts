import mongoose from "mongoose";
import Cat, { CreateCatByICat, ICat, CatCreateDTO, CatUpdateDTO } from "../../domain/entities/Cat";
import CatRepoInterface from "../repositories_interface/CatRepoInterface";
import ImageRepoInterface from "../repositories_interface/ImageRepoInterface";


const CatSchema = new mongoose.Schema<ICat>({
    name: { type: String, required: true },
    age: { type: String, required: true },
    id_bowl: { type: String, required: true },
    id_owner: { type: String, required: true },
    photo: { type: String, required: false },
    lastRegister: {type: Date, required: false},
});

export default class CatRepo implements CatRepoInterface, ImageRepoInterface{

    model: mongoose.Model<ICat>;

    constructor(connection : mongoose.Mongoose){
        this.model = connection.model('Cat', CatSchema);
    }

    async getAllPhotosByOwnerId(owner_id: string): Promise<Map<string | null, string>> {
        const documents: any[] = await this.model.find({id_owner: owner_id});
        const photosMap = new Map<string | null, string>();
        documents.forEach((document) => {
            photosMap.set(document.photo || null, document._id);
        })
        return photosMap;
    }

    async addPhoto(id: string, photoURL: string): Promise<void> {
        await this.model.updateOne({_id: id}, {$set: {photo: photoURL}});
    }

    async updatePhoto(id: string, photoURL: string): Promise<string | null> {
        const document = await this.model.findByIdAndUpdate({_id: id}, {$set: {photo: photoURL}}, {new: true}); 
        if (!document) throw new Error("Couldn't update the cat document.");
        return document.photo || null;
    }

    async getAll(id_owner: string): Promise<Cat[] | null> {
        const documents = await this.model.find({id_owner: id_owner});
        if (!documents) return null;
        const cats: Cat[] = documents.map((document) => {
            return CreateCatByICat(document, document._id.toString())
        })
        return cats;
    }

    async create(catCreateDTO: CatCreateDTO): Promise<string>{
        const result = await this.model.insertOne(catCreateDTO);
        if (!result) throw new Error("Couldn't create the cat document.")
        return result.id;
    };

    // add a condition to only allow updates if the id_owner is equal to the one stored. 
    // add another if the bowl exists.
    async update(catUpdateDTO: CatUpdateDTO, id: string): Promise<Cat>{
        const document = await this.model.findByIdAndUpdate({_id: id}, {$set: catUpdateDTO}, { new: true });
        if (!document) throw new Error("Couldn't update the cat document.");
        return CreateCatByICat(document, document._id.toString());
    };

    async updateAttempt(id_cat: string): Promise<void> {
        const document = await this.model.findByIdAndUpdate({_id: id_cat}, {$set: {lastRegister: new Date()}}, { new: true });
        if (!document) throw new Error("Couldn't update the cat document.");
        return;
    }

    async delete(id: string): Promise<void>{
        const document = await this.model.findByIdAndDelete({_id: id});
        if(!document) throw new Error("Couldn't delete the cat document.");
    };
    
    async findById(id: string): Promise<Cat>{
        const data = await this.model.findById({_id: id}) // nao sei se é o melhor metodo, mas foi isso 
        if (!data) throw new Error("Couldn't find the cat document.");
        return CreateCatByICat(data, data._id.toString());
    };
}