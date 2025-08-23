require("dotenv").config();
import { ChildProcessWithoutNullStreams, spawn } from "child_process";
import AuthenticationInterface from "../repositories_interface/AuthenticationRepoInterface";

export default class IdentificationModelRepo implements AuthenticationInterface {
	private child: ChildProcessWithoutNullStreams;
	private venv: string;
	private model_path: string;

	constructor() {
		if (!process.env.MODEL_VENV || !process.env.MODEL_PATH)
			throw new Error("No .env variables for model path and venv");
		this.venv = process.env.MODEL_VENV;
		this.model_path = process.env.MODEL_PATH;
		this.child = spawn(this.venv, [this.model_path]);
	}

	run(buffer: Buffer<ArrayBuffer>): Promise<(string | number)[]> {
		let output = "";
		let error = "";

		return new Promise((resolve, reject) => {
			const listener = (data: Buffer) => {
				output += data.toString();
				if (output.includes("\n")) {
					// simplistic: assumes output ends with newline
					this.child.stdout.off("data", listener);
					resolve(JSON.parse(output.trim()));
				}
			};

			this.child.stdout.on("data", listener);

			this.child.stderr.on("data", (data) => {
				error += data.toString();
			});

			// Handle process error (e.g., executable not found)
			this.child.on("error", (err: Error) => {
				reject(new Error(`Failed to start Python process: ${err.message}`));
			});

			// 4. Write data to the child process's stdin
			this.child.stdin.write(buffer);
			this.child.stdin.end(); // Important: signal end of input
		});
	}

	end() {
		this.child.kill();
		if (!this.child.killed)
			throw new Error(
				"Either the child process wasn't initiated or the process couldn't be killed.",
			);
	}
}
