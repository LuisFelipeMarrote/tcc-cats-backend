// import Microcomputer from "./Microcomputer";

export default class Bowl{
    // private microcomputer: Microcomputer; // trocar por uma interface
    private typeOfFood!: string;

    constructor(){}

    changeTypeOfFood(typeOfFood: string){
        this.typeOfFood = typeOfFood;
    }
    
    getTypeOfFood(){
        return this.typeOfFood;
    }

    
}