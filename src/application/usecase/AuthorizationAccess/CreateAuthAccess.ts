import Access from "../../../domain/entities/Access";
import Bowl from "../../../domain/entities/Bowl";
import Gato from "../../../domain/entities/Gato";
import Rule from "../../../domain/entities/Rule";
import AuthAccessRepoInterface from "../../../infra/repositories_interface/AuthAccessRepoInterface";
import BowlRepoInterface from "../../../infra/repositories_interface/BowlRepoInterface";
import GatoRepoInterface from "../../../infra/repositories_interface/GatoRepoInterface";
import RuleRepoInterface from "../../../infra/repositories_interface/RuleRepoInterface";

export default class CreateAuthAccess {
	private gatoRepo: GatoRepoInterface;
	private bowlRepo: BowlRepoInterface;
	private ruleRepo: RuleRepoInterface;
	private accessRepo: AuthAccessRepoInterface;

	constructor(
		gatoRepo: GatoRepoInterface,
		bowlRepo: BowlRepoInterface,
		ruleRepo: RuleRepoInterface,
		accessRepo: AuthAccessRepoInterface,
	) {
		this.gatoRepo = gatoRepo;
		this.bowlRepo = bowlRepo;
		this.ruleRepo = ruleRepo;
		this.accessRepo = accessRepo;
	}

	async execute(id_owner: string, id_gato: string, id_bowl: string, id_rule: string) {
		const [gato, bowl, rule]: [Gato, Bowl, Rule] = await Promise.all([
			this.gatoRepo.findById(id_gato),
			this.bowlRepo.findById(id_bowl),
			this.ruleRepo.findById(id_rule),
		]);

		if (!gato || !bowl || !rule)
			throw new Error("Can't create an access, information given is invalid.");

		const savedAccess: Access | null = await this.accessRepo.findByIdBowlAndIdGato(
			id_bowl,
			id_gato,
		);

		if (savedAccess) throw new Error("There is already an access for this bowl and gato");

		const access = new Access(id_gato, id_bowl, id_rule, id_owner);
		const response = await this.accessRepo.create(access);
		return response;
	}
}
