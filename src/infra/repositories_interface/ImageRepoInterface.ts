export default interface ImageRepoInterface{
    addPhoto(id: string, photoURL: string): Promise<void>;
    updatePhoto(id: string, photoURL: string): Promise<string | null>;
    getAllPhotosById(id: string): Promise<(string | null)[]>
}