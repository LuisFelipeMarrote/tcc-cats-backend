export default class Rules{
    private window: number = 0;
    private maxWindowsPerDay: number = 2;

    constructor(){}

    changeTimeWindow(timeMinutes: number){ 
        if(timeMinutes > 0 || timeMinutes < 1440) throw new Error("Window must be lower than 3600 or smaller than 0")
        this.window = timeMinutes;
    }

    changeMaxWindowsPerDay(times: number){
        if(times < 0) throw new Error("Number of times must be bigger than zero");
        this.maxWindowsPerDay = times;
    }

    getMaxWindowsPerDay(){
        return this.maxWindowsPerDay;
    }

    getTimeWindow(){
        return this.window;
    }
    
}