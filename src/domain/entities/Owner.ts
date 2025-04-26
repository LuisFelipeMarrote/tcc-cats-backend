import { Address } from "../../types/Address";

export default class Owner{
    private address: Address;
    private name: string;
    private email: string; // colocar um tipo especifico
    private password: string; // colocar um tipo especifico
    
    constructor(
        address: Address,
        name: string, 
        email: string, 
        password: string){
        this.address = address;
        this.name = name;
        this.email = email;
        this.password = password;
    }

    getAddress(){
        return this.address;
    }

    getName(){
        return this.name;
    }

    getEmail(){
        return this.email;
    }

    getPassword(){
        return this.password;
    }
}