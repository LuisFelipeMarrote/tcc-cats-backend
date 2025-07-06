import Window from "../../types/Window";

export interface IRule {
    window: Window,
    maxWindowsPerDay: number,
    id_cat: string,
    id_bowl: string,
}

export default class Rule implements IRule{
    private _window: Window;
    private _maxWindowsPerDay: number;
    private _id_cat: string;
    private _id_bowl: string;

    constructor(
        timeHours: number,
        maxWindowsPerDay: number,
        id_cat: string,
        id_bowl: string) {
        this._window = new Window(timeHours);
        this._maxWindowsPerDay = maxWindowsPerDay;
        this._id_cat = id_cat;
        this._id_bowl = id_bowl;
    }

    changeTimeWindow(timeHours: number) { 
        this._window = new Window(timeHours);
    }

    changeMaxWindowsPerDay(times: number) {
        if(times < 0) throw new Error("Number of times must be bigger than zero");
        this._maxWindowsPerDay = times;
    }

    get id_bowl() { 
        return this._id_bowl;
    }

    get id_cat() {
        return this._id_cat;
    }

    get maxWindowsPerDay(){
        return this._maxWindowsPerDay;
    }

    get window(){
        return this._window;
    }
    
}