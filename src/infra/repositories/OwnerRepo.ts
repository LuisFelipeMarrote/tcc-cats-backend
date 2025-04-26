import mongoose from "mongoose";
import Owner from "../../domain/entities/Owner";
import OwnerRepoInterface from "../../domain/repositories_interface/OwnerRepoInterface";

interface IOwner {
    id_address: string,
    name: string,
    email: string, // colocar um tipo especifico
    password: string, // colocar um tipo especifico
};

const OwnerSchema = new mongoose.Schema<IOwner>({
    id_address: { type: String, required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true },
});

export default class OwnerRepo implements OwnerRepoInterface{

    model: mongoose.Model<IOwner>;

    constructor(connection : mongoose.Mongoose){
        this.model = connection.model('Owner', OwnerSchema);
    }

    create(owner: Owner): void{
        console.log("owner:",owner.getEmail());
    };

    delete(id: string): void{
        console.log("id:",id);
    };
    
    findByEmail(email: string): void{
        console.log("email:",email);
        // const owner = this.model.findOne({email: email}) // nao sei se é o melhor metodo, mas foi isso 
    };
    
    getById(id: string): void{
        console.log("id:",id);
    };
}