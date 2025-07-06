export default class Window {
    private value: number;

    constructor(value: number) {
        this.#isValid(value);
        this.value = value;
    }
    
    setValue(value: number) {
        this.#isValid(value);
        this.value = value;
    }

    getValue() {
        return this.value;
    }

    #isValid(value: number): void {
        if(!value) throw new Error("Value in Window isn't initialized.")
        if(value > 8 || value < 3) throw new Error("Invalid Window value, it has to be between 3 and 8.");
    }
}