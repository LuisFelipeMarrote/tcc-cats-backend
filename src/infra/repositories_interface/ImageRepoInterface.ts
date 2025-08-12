export default interface ImageRepoInterface{
    addPhoto(id: string, photoURL: string): Promise<void>;
    updatePhoto(id: string, photoURL: string): Promise<string | null>;
    getAllPhotosByOwnerId(id: string): Promise<Map<string | null, string>>;
}