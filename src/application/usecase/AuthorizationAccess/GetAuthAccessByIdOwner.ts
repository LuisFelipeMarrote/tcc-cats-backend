import AuthAccessRepoInterface from "../../../infra/repositories_interface/AuthAccessRepoInterface";
import BowlRepoInterface from "../../../infra/repositories_interface/BowlRepoInterface";
import GatoRepoInterface from "../../../infra/repositories_interface/GatoRepoInterface";
import RuleRepoInterface from "../../../infra/repositories_interface/RuleRepoInterface";
import Access from "../../../domain/entities/Access";
import Bowl from "../../../domain/entities/Bowl";
import Gato from "../../../domain/entities/Gato";
import Rule from "../../../domain/entities/Rule";

export default class GetAuthAccessByIdOwner {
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

	async execute(id_owner: string): Promise<any> {
		const multiAccess: Access[] = await this.accessRepo.getAll(id_owner);
		const mapGato = new Map<string, Gato>();
		const mapBowl = new Map<string, Bowl>();
		const mapRule = new Map<string, Rule>();

		let data: any[] = [];
		for (const access of multiAccess) {
			let bowl: Bowl | undefined = mapBowl.get(access.getIdBowl());
			if (!bowl) {
				const bowlNew: Bowl = await this.bowlRepo.findById(access.getIdBowl());
				mapBowl.set(access.getIdBowl(), bowlNew);
				bowl = bowlNew;
			}

			let rule: Rule | undefined = mapRule.get(access.getIdRule());
			if (!rule) {
				const ruleNew: Rule = await this.ruleRepo.findById(access.getIdRule());
				mapRule.set(access.getIdRule(), ruleNew);
				rule = ruleNew;
			}

			let gato: Gato | undefined = mapGato.get(access.getIdGato());
			if (!gato) {
				const gatoNew: Gato = await this.gatoRepo.findById(access.getIdGato());
				mapGato.set(access.getIdGato(), gatoNew);
				gato = gatoNew;
			}

			data.push({
				gato: { id: gato.getId(), name: gato.getName() },
				rule: { id: rule.getId(), name: rule.getName() },
				bowl: { id: bowl.id, name: bowl.location },
				lastRegister: access.getLastRegister(),
				id: access.getId(),
			});
		}

		return data;
	}
}
