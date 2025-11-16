import PhotoRepoInterface from "../../infra/repositories_interface/PhotoRepoInterface";
import PhotoResourceRepoInterface from "../../infra/repositories_interface/PhotoResourceRepoInterface";
import AuthenticationRepoInterface from "../../infra/repositories_interface/AuthenticationRepoInterface";
import GetResourcePhotoByResourceId from "./GetResourcePhotoByResourceId";
import Authentication from "./Authentication";
import Access from "../../domain/entities/Access";
import AuthAccessRepoInterface from "../../infra/repositories_interface/AuthAccessRepoInterface";
import RuleRepoInterface from "../../infra/repositories_interface/RuleRepoInterface";
import Rule from "../../domain/entities/Rule";
import UpdateAuthAccess from "./AuthorizationAccess/UpdateAuthAccess";
import PhotoLogRepoInterface from "../../infra/repositories_interface/PhotoLogRepoInterface";
import CreatePhotoLog from "./PhotoLog/CreatePhotoLog";
import BowlRepoInterface from "../../infra/repositories_interface/BowlRepoInterface";

export default class Activate {
	private photoRepo: PhotoRepoInterface;
	private photoLogRepo: PhotoLogRepoInterface;
	private photoResourceRepo: PhotoResourceRepoInterface;
	private authenticantion: AuthenticationRepoInterface;
	private accessRepo: AuthAccessRepoInterface;
	private ruleRepo: RuleRepoInterface;
	private bowlRepo: BowlRepoInterface;

	constructor(
		photoRepo: PhotoRepoInterface,
		photoLogRepo: PhotoLogRepoInterface,
		photoResourceRepo: PhotoResourceRepoInterface,
		authenticantion: AuthenticationRepoInterface,
		accessRepo: AuthAccessRepoInterface,
		ruleRepo: RuleRepoInterface,
		bowlRepo: BowlRepoInterface,
	) {
		this.photoRepo = photoRepo;
		this.photoLogRepo = photoLogRepo;
		this.photoResourceRepo = photoResourceRepo;
		this.authenticantion = authenticantion;
		this.accessRepo = accessRepo;
		this.ruleRepo = ruleRepo;
		this.bowlRepo = bowlRepo;
	}

	async execute(file: any, id_hardware: string): Promise<Buffer> {
		const createPhotoLog = new CreatePhotoLog(this.photoLogRepo, this.photoRepo);
		const bowl = await this.bowlRepo.findByIdHardware(id_hardware);
		// get cat's id by checking authorized in the bowls.
		const multiAccess: Access[] | null = await this.accessRepo.findByIdBowl(bowl.id);
		if (!multiAccess) throw new Error("No gatos register to this bowl");
		const id_owner = multiAccess[0].getIdOwner();
		// garfada para pegar os rules
		const idGatoToAccess: any[] = multiAccess.map((access) => {
			return { id_gato: access.getIdGato(), access: access };
		});
		const mapGatoAccess = new Map<string, Access>();
		for (const gatoAccess of idGatoToAccess) {
			mapGatoAccess.set(gatoAccess.id_gato, gatoAccess.access);
		}

		const id_gatos: string[] = Array.from(mapGatoAccess.keys());
		// get photos
		const getMapBufferResourceId = new GetResourcePhotoByResourceId(this.photoResourceRepo);
		const mapBufferResourceId: Map<
			Buffer<ArrayBufferLike>,
			string
		> = await getMapBufferResourceId.execute(id_gatos);
		// const getAllPetPhotos = new GetAllPetPhotos(this.imageRepo);
		// const mapPhotosIds: Map<Buffer, string> = await getAllPetPhotos.execute(owner_id);
		const auth = new Authentication(this.authenticantion);
		const photoArray: Buffer[] = Array.from(mapBufferResourceId.keys());
		const buffer = await auth.execute(file.buffer, photoArray);
		if (!buffer) {
			await createPhotoLog.execute(file, id_owner, "Gato desconhecido");
			throw new Error("No matches!");
		}

		const id_cat: string | undefined = mapBufferResourceId.get(buffer);
		if (!id_cat) {
			await createPhotoLog.execute(file, id_owner, "Gato desconhecido");
			throw new Error("No matches!");
		}

		const access: Access | undefined = mapGatoAccess.get(id_cat);

		if (!access) {
			await createPhotoLog.execute(file, id_owner, "Gato não está liberado", id_cat);
			throw new Error("No access to this gato id");
		}

		const now = new Date();

		const isOk = await this.isOkByRule(
			access.getIdRule(),
			new Date(),
			access.getLastRegister(),
		);

		if (!isOk) {
			await createPhotoLog.execute(file, id_owner, "Gato já comeu", id_cat);
			throw new Error("The gato already ate, he needs to wait.");
		}
		const updateAuthAccess = new UpdateAuthAccess(this.accessRepo);
		await createPhotoLog.execute(file, id_owner, "Gato autorizado", id_cat);
		access.updateLastRegister(now);
		updateAuthAccess.execute(access);

		return buffer;
	}

	private async isOkByRule(id_rule: string, now: Date, before: Date | undefined) {
		if (!before) return true;
		const rule: Rule = await this.ruleRepo.findById(id_rule);
		if (rule.isAllowed(before, now)) return true;
		return false;
	}
}
