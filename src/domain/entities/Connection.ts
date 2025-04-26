import InterfaceConnection from "./InterfaceConnection";

export default class Connection implements InterfaceConnection{
    //private statusConnectivity!: string;

    constructor(){}
    startConnection(url: string){
        console.log("url:", url);
    };
    endConnection(){};
    checkConnection(): Boolean{
        return false;
    };
}