import Window from "../../types/Window";

export default class Rule {
	private id: string | undefined;
	private id_owner: string;
	private name: string;
	private window: Window;
	// private maxWindowsPerDay: number;

	constructor(
		timeHours: number,
		// maxWindowsPerDay: number,
		name: string,
		id_owner: string,
		id?: string,
	) {
		this.window = new Window(timeHours);
		// this.maxWindowsPerDay = maxWindowsPerDay;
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

	// changeMaxWindowsPerDay(times: number) {
	// 	if (times < 0) throw new Error("Number of times must be bigger than zero");
	// 	this.maxWindowsPerDay = times;
	// }

	getWindow(): Window {
		return this.window;
	}

	// getMaxWindowsPerDay(): number {
	// 	return this.maxWindowsPerDay;
	// }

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
