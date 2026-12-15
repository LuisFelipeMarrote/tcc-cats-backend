import Window from "../../types/Window";

export default class Rule {
	private id: string | undefined;
	private id_owner: string;
	private name: string;
	private window: Window;
	private quantity: number;

	constructor(timeHours: number, quantity: number, name: string, id_owner: string, id?: string) {
		this.window = new Window(timeHours);
		this.quantity = quantity;
		this.name = name;
		this.id_owner = id_owner;
		this.id = id;
	}

	isAllowed(lastTime: Date, nowTime: Date) {
		if (this.window.getValue() * 3600000 + lastTime.getTime() < nowTime.getTime()) return true;
		return false;
	}

	changeTimeWindow(timeHours: number) {
		this.window = new Window(timeHours);
	}

	getWindow(): Window {
		return this.window;
	}

	setQuantity(quantity: number): void {
		this.quantity = quantity;
	}

	getQuantity(): number {
		return this.quantity;
	}

	getName() {
		return this.name;
	}

	getIdOwner(): string {
		return this.id_owner;
	}

	getId(): string | undefined {
		return this.id;
	}
}
