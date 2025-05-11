import mongoose from "mongoose";
import Owner, { CreateOwnerByIOwner, IOwner, OwnerCadastro } from "../../domain/entities/Owner";
import OwnerRepoInterface from "../../domain/repositories_interface/OwnerRepoInterface";

const OwnerSchema = new mongoose.Schema<IOwner>({
    address: { type: Object, required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true },
});

export default class OwnerRepo implements OwnerRepoInterface{

    model: mongoose.Model<IOwner>;

    constructor(connection : mongoose.Mongoose){
        this.model = connection.model('Owner', OwnerSchema);
    }

    async create(owner: OwnerCadastro): Promise<string>{
        console.log("owner:", owner);
        const data = await this.model.findOne({email: owner.email});
        if( data ) throw new Error("User already exists in the database.")
        const result = await this.model.insertOne(owner.getIOwner());
        if (!result) throw new Error("Couldn't create a user.")
        return result.id;
    };

    async delete(id: string): Promise<void>{
        await this.model.findByIdAndDelete({_id: id});
    };
    
    async findByEmailandPassword(email: string, password: string): Promise<Owner>{
        const data = await this.model.findOne({email: email, password: password}) // nao sei se é o melhor metodo, mas foi isso 
        if (!data) throw new Error("Can't find document");
        return CreateOwnerByIOwner(data, data._id.toString());
    };
    
    async findById(id: string): Promise<Owner>{
        const data = await this.model.findById({_id: id}) // nao sei se é o melhor metodo, mas foi isso 
        if (!data) throw new Error("Can't find document");
        return CreateOwnerByIOwner(data, data._id.toString());
    };
}