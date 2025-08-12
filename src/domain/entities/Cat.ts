// missing rules
export interface ICat {
    name: string,
    age: string,
    id_bowl: string,
    id_owner: string,
    photo?: string | undefined,
    lastRegister?: Date,
};

export type CatCreateDTO = Pick<ICat, "name" | "age" | "id_bowl" | "id_owner">;
export type CatUpdateDTO = Pick<ICat, "name" | "age" | "id_bowl" | "id_owner">;

export function CreateCatByICat(iCat: ICat, id: string): Cat{
    return new Cat(id, iCat.name, iCat.age, iCat.id_bowl, iCat.id_owner, iCat?.photo, iCat?.lastRegister);
};

export default class Cat implements ICat {
    private _id: string;
    private _name: string;
    private _age: string;
    private _id_bowl: string;
    private _id_owner: string;
    private _photo: string | undefined;
    private _lastRegister?: Date

    constructor(
        id: string,
        name: string,
        age: string,
        id_bowl: string,
        id_owner: string,
        photo?: string,
        lastRegister?: Date,
    ) {
        this._id = id
        this._name = name;
        this._age = age;
        this._id_bowl = id_bowl;
        this._id_owner = id_owner;
        this._photo = photo;
        this._lastRegister = lastRegister ? lastRegister : undefined;
    }
    get lastRegister(): Date | undefined{
        return this._lastRegister;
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

    toObject(){
        return {
            id: this.id,
            name: this.name,
            age: this.age,
            id_bowl: this.id_bowl,
            id_owner: this.id_owner,
            photo: this.photo,
            lastRegister: this.lastRegister,
        };
    }
}
