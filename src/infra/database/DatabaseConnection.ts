import Connection from "./Connection";
import mongoose from "mongoose";

export default class DatabaseConnection implements Connection{
    connection: mongoose.Mongoose | null = null;

    constructor(){
    }

    async connect(){
        this.connection = await mongoose.connect("mongodb://admin:adminpassword@localhost:27017/"); 
    }

    getConnection() : mongoose.Mongoose {
        if (!this.connection) throw new Error("Couldn't connect to the database.")
        return this.connection;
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