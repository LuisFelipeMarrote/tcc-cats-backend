import { spawn } from "child_process";

export default class AuthenticationRepo {
    async run(target: any, samples: any[]): Promise< (string | number)[]> {
        return new Promise((resolve, reject) => {
            const python = spawn('/home/luisf/siamese-env/bin/python', ['/home/luisf/vc/recognition.py', target, ...samples]);

            let output = '';
            let error = '';

            python.stdout.on('data', (data) => {
              output += data.toString();
            });
        
            python.stderr.on('data', (data) => {
              error += data.toString();
            });
        
            python.on('close', (code) => {
              if (code !== 0) {
                return reject(`Python script failed: ${error}`);
              }
                try {
                    // You can parse the final line if it's a JSON or list
                    const lines = output.trim().split('\n');
                    const lastLine = lines[lines.length - 1];
                    // 1. Substitui todas as aspas simples (') por aspas duplas (")
                    const jsonFriendlyString = lastLine.replace(/'/g, '"');

                    // 2. Converte a string formatada em JSON para um array
                    // O tipo (string | number)[] indica que a lista pode conter tanto strings quanto números.
                    const resultList: (string | number)[] = JSON.parse(jsonFriendlyString);
                    resolve(resultList);
                } catch (err) {
                    reject(`Failed to parse Python output: ${err}`);
                }
            });
        });
    }
    
}