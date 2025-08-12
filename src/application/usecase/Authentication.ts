import AuthenticationRepoInterface from "../../infra/repositories_interface/AuthenticationRepoInterface";

/**
 * Checks if a target (photo) matches one of the samples (photos). 
 * If there is a match then it return's the position in the samples array,
 * else return's null.
 */
export default class Authentication {
    constructor(readonly authenticationRepoInterface: AuthenticationRepoInterface){}
    
    async execute(target: Buffer, samples: Buffer[]): Promise<Buffer | null>{
        const finalBuffer = this.#createFinalBuffer(target,samples);
        const results: (string | number)[] = await this.authenticationRepoInterface.run(finalBuffer);
        const indexOfMinValue = this.#findIndexOfMinValue(results);
        const comparisonNumber = 0.242;
        const valueAtIndex = results[indexOfMinValue];
        console.log("indexOfMinValue:", indexOfMinValue);
        if (typeof valueAtIndex === 'number') {
          // 2. Comparamos o valor com nosso número de referência
          if (valueAtIndex < comparisonNumber) {
            return samples[indexOfMinValue];
          } else {
            return null;
          }
        } else {
          return null;
        }
    };

    #toUInt32BE(value: number): Buffer {
      const buf = Buffer.alloc(4);
      buf.writeUInt32BE(value, 0); // Write as 32-bit unsigned integer, Big-Endian
      return buf;
    }

    #createFinalBuffer(targetImageBuffer: Buffer, sampleImageBuffers: Buffer[]): Buffer<ArrayBuffer> {
       // 2. Prepare data for stdin as a single Buffer
       let stdinDataParts: (Buffer | string)[] = [];

       // Add target image length and buffer
       stdinDataParts.push(this.#toUInt32BE(targetImageBuffer.length));
       stdinDataParts.push(targetImageBuffer);

       // Add number of samples
       stdinDataParts.push(this.#toUInt32BE(sampleImageBuffers.length));

       // Add each sample image length and buffer
       for (const sampleBuf of sampleImageBuffers) {
           stdinDataParts.push(this.#toUInt32BE(sampleBuf.length));
           stdinDataParts.push(sampleBuf);
       }
       // why not just add all as buffers?
       // Concatenate all parts into a single Buffer
       const finalStdinBuffer = Buffer.concat(
           stdinDataParts.map(part => typeof part === 'string' ? Buffer.from(part, 'utf-8') : part)
       );

       return finalStdinBuffer;
    }

    #findIndexOfMinValue(array: (string | number)[]): number { 
      const indexOfMinValue = array.reduce((minIndex: number, currentValue: number | string, currentIndex: number, array: (string | number)[]) => { 
          // Ignora elementos que não são números
          if (typeof currentValue !== 'number') {
            return minIndex;
          }
      
          // Se for o primeiro número que encontramos (minIndex é -1)
          // OU se o número atual for menor que o menor número já registrado
          if (minIndex === -1 || currentValue < (array[minIndex] as number)) {
            // Retornamos o índice ATUAL como o novo "menor índice até agora"
            return currentIndex;
          }
      
          // Caso contrário, mantemos o menor índice que já tínhamos
          return minIndex;
        }, 
        -1 // Valor inicial do acumulador (minIndex). -1 indica que ainda não achamos nenhum número.
      );
      return indexOfMinValue;
    }
}