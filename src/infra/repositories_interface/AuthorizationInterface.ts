export default interface Authorization {
    run(target: string, samples: string[]): Promise<string>;
}
