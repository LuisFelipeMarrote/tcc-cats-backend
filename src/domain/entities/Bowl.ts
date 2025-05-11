export interface IBowl {
    typeOfFood: string,
    location: string,
    id_owner: string,
};

export function CreateBowlByIBowl(iBowl: IBowl, id: string): Bowl{
    return new Bowl(id, iBowl.typeOfFood, iBowl.location, iBowl.id_owner);
};

export class RegisterBowl implements IBowl {
    private _typeOfFood: string;
    private _location: string;
    private _id_owner: string;

    constructor(
        typeOfFood: string,
        location: string,
        id_owner: string
    ) {
        this._typeOfFood = typeOfFood;
        this._location = location;
        this._id_owner = id_owner;
    }

    get typeOfFood() {
        return this._typeOfFood;
    }
    
    get location() { 
        return this._location;
    }

    get id_owner(){
        return this._id_owner;
    }
    
    getIBowl(): IBowl{
        return {
            typeOfFood: this._typeOfFood,
            location: this._location,
            id_owner: this._id_owner
        }
    }
}

export default class Bowl implements IBowl {
    private _id: string;
    private _typeOfFood: string;
    private _location: string;
    private _id_owner: string;

    constructor(
        id: string,
        typeOfFood: string,
        location: string,
        id_owner: string
    ) {
        this._id = id;
        this._typeOfFood = typeOfFood;
        this._location = location;
        this._id_owner = id_owner;
    }

    get id() { 
        return this._id;
    }
    
    get typeOfFood() {
        return this._typeOfFood;
    }

    get location() { 
        return this._location;
    }

    get id_owner(){
        return this._id_owner;
    }

    changeTypeOfFood(typeOfFood: string) {
        this._typeOfFood = typeOfFood;
    }
}
