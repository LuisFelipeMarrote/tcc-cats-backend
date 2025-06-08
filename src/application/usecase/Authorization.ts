import { spawn } from "child_process";


export default class Authorization{
    constructor(){}
    
    async execute(target: string, samples: string[]): Promise<any>{

        const python = spawn('/home/luisf/siamese-env/bin/python', ['/home/luisf/vc/recognition.py', target, ...samples]);

        let output = '';

        python.stdout.on('data', (data) => {
            output += data.toString();
        });

        python.stderr.on('data', (data) => {
            console.error('Python error:', data.toString());
        });

        python.on('close', (code) => {
            if (code === 0) {
                return output.trim();
            } else {
                throw new Error("Python script failed.");
            }
        });
    };
}