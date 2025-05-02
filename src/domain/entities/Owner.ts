import { Address } from "./Address";

export interface IOwner {
    address: Address,
    name: string,
    email: string, // colocar um tipo especifico
    password: string, // colocar um tipo especifico
};

export function CreateOwnerByIOwner(iOwner: IOwner, id: string): Owner{
    return new Owner(id, iOwner.address, iOwner.email, iOwner.name, iOwner.password);
};

export class OwnerCadastro implements IOwner{
    private _address: Address;
    private _name: string;
    private _email: string; // colocar um tipo especifico
    private _password: string; // colocar um tipo especifico
    
    constructor(
        address: Address,
        name: string, 
        email: string, 
        password: string){
        this._address = address;
        this._name = name;
        this._email = email;
        this._password = password;
    }

    getIOwner(): IOwner{
        return {
            address: this.address,
            name: this.name,
            email: this.email,
            password: this.password,
        }
    }

    get address(): Address{
        return this._address;
    }

    get name(){
        return this._name;
    }

    get email(){
        return this._email;
    }

    get password(){
        return this._password;
    }
    
}

export default class Owner implements IOwner{
    private _id: string;
    private _address: Address;
    private _name: string;
    private _email: string; // colocar um tipo especifico
    private _password: string; // colocar um tipo especifico
    
    constructor(
        id: string,
        address: Address,
        name: string, 
        email: string, 
        password: string){
        this._id = id;
        this._address = address;
        this._name = name;
        this._email = email;
        this._password = password;
    }

    getIOwner(): IOwner{
        return {
            address: this.address,
            name: this.name,
            email: this.email,
            password: this.password,
        }
    }

    get id(): string{
        return this._id;
    }

    get address(): Address{
        return this._address;
    }

    get name(){
        return this._name;
    }

    get email(){
        return this._email;
    }

    get password(){
        return this._password;
    }
}