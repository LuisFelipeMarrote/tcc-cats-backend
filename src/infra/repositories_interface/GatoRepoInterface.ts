import Gato from "../../domain/entities/Gato";

export default interface GatoRepoInterface {
	create(gato: Gato): Promise<string>;
	findById(id: string): Promise<Gato>; // void por enquanto, tenho que ver oq retornar
	getAllByOwnerId(id_owner: string): Promise<Gato[] | null>;
	update(gato: Gato): Promise<Gato>;
	delete(id: string): Promise<void>;
}
