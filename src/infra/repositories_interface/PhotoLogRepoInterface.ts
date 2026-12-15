import Log from "../../domain/entities/Log";

export default interface PhotoLogRepoInterface {
	create(log: Log): Promise<string>;
	getAllByDate(date: Date, id_owner: string): Promise<Log[]>;
}
