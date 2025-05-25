// missing rules
export interface ICat {
    name: string,
    age: string,
    id_bowl: string,
    id_owner: string,
    photo?: string | undefined,
};

export interface CatCreateDTO extends ICat {}

export function CreateCatByICat(iCat: ICat, id: string): Cat{
    return new Cat(id, iCat.name, iCat.age, iCat.id_bowl, iCat.id_owner, iCat?.photo);
};

export default class Cat implements ICat {
    private _id: string;
    private _name: string;
    private _age: string;
    private _id_bowl: string;
    private _id_owner: string;
    private _photo: string | undefined;

    constructor(
        id: string,
        name: string,
        age: string,
        id_bowl: string,
        id_owner: string,
        photo?: string,
    ) {
        this._id = id
        this._name = name;
        this._age = age;
        this._id_bowl = id_bowl;
        this._id_owner = id_owner;
        this._photo = photo;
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

    get id_bowl() {
        return this._id_bowl;
    }
    
    get id_owner() {
        return this._id_owner;
    }
    
    get photo() {
        return this._photo;
    }
}
