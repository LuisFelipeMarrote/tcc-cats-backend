import Connection from "./Connection";
import mongoose from "mongoose";

export default class DatabaseConnection implements Connection{
    connection: mongoose.Mongoose | null = null;

    constructor(){
        this.connect();
        
    }

    async connect(){
        this.connection = await mongoose.connect("mongodb://localhost:27017/"); 
    }

    getConnection() : mongoose.Mongoose | null {
        if (this.connection)
            return this.connection;
        console.log("tentando me reconectar")
        this.connect();
        return null;
    }

    close(){
        if(this.connection){
            this.connection.disconnect();
            console.log("Conexão terminada");
            return;
        }
        console.log("Não existe conexão");

    }
}