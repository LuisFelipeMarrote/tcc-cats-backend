export default interface AuthenticationRepoInterface {
    run(buffer: Buffer<ArrayBuffer>): Promise< (string | number)[]>;
}
