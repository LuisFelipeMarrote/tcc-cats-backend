import { spawn } from "child_process";
import AuthenticationInterface from "../repositories_interface/AuthenticationRepoInterface";

export default class AuthenticationRepo implements AuthenticationInterface {
    async run(buffer: Buffer<ArrayBuffer>): Promise< (string | number)[]> {
      return new Promise((resolve, reject) => {
        const python = spawn('/home/luisf/siamese-env/bin/python', ['/home/luisf/vc/recognition.py']);

        let output = '';
        let error = '';

        python.stdout.on('data', (data) => {
          output += data.toString();
        });
    
        python.stderr.on('data', (data) => {
          error += data.toString();
        });
    
        python.on('close', (code: number) => {
            if (code === 0) {
                try {
                    const result = JSON.parse(output);
                    resolve(result);
                } catch (parseError: any) {
                    console.error('Failed to parse JSON from Python script stdout:', parseError);
                    console.error('Raw stdout:', output);
                    console.error('Raw stderr:', error);
                    reject(new Error(`Script succeeded but JSON parse failed: ${parseError.message}`));
                }
            } else {
                console.error(`Python script exited with code ${code}`);
                console.error('Python script stderr:', output);
                console.error('Python script stdout (if any):', output); // In case errors go to stdout
                reject(new Error(`Python script failed with exit code ${code}. Error: ${error || output}`));
            }
        });

        // Handle process error (e.g., executable not found)
        python.on('error', (err: Error) => {
            console.error('Failed to start Python process:', err);
            reject(new Error(`Failed to start Python process: ${err.message}`));
        });

        // 4. Write data to the child process's stdin
        python.stdin.write(buffer);
        python.stdin.end(); // Important: signal end of input
      });
    }
}