import InterfaceConnection from "./InterfaceConnection";
//import { Image } from "../../types/Image";

export default class Microcomputer{
    //private statusOperability: string = '';
    private connection!: InterfaceConnection;
    private lastRun!: Date;
    //private image!: Image;

    contructor(connection: InterfaceConnection){
        this.connection = connection;
    }

    connect(){
        let url:string = '';
        this.connection.startConnection(url);
    }

    run(){
        if(this.connection.checkConnection()) throw new Error("Not connected")
        this.registerLastRun(new Date())
    }

    registerLastRun(data : Date){
        this.lastRun = data;
    }

    getLastRun(){
        return this.lastRun;
    }

    autorization(){

    }

    reciveImage(){

    }
}

