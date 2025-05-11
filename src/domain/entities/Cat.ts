// missing rules
export interface ICat {
    name: string,
    age: string,
    id_bowl: string,
};

export function CreateCatByICat(iCat: ICat, id: string): Cat{
    return new Cat(id, iCat.name, iCat.age, iCat.id_bowl);
};

export class RegisterCat implements ICat {
    private _name: string;
    private _age: string;
    private _id_bowl: string;

    constructor(
        name: string,
        age: string,
        id_bowl: string
    ) {
        this._name = name;
        this._age = age;
        this._id_bowl = id_bowl;
    }

    get name() {
        return this._name;
    }
    
    get age() { 
        return this._age;
    }

    get id_bowl(){
        return this._id_bowl;
    }
    
    getICat(): ICat{
        return {
            name: this._name,
            age: this._age,
            id_bowl: this._id_bowl
        }
    }
}

export default class Cat implements ICat {
    private _id: string;
    private _name: string;
    private _age: string;
    private _id_bowl: string;

    constructor(
        id: string,
        name: string,
        age: string,
        id_bowl: string
    ) {
        this._id = id
        this._name = name;
        this._age = age;
        this._id_bowl = id_bowl;
    }

    get id(){
        return this._id;
    }

    get name() {
        return this._name;
    }
    
    get age() { 
        return this._age;
    }

    get id_bowl(){
        return this._id_bowl;
    }
}
