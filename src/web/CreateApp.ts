import multer from "multer";
import express from "express";
import Owner, { OwnerCadastro } from "../domain/entities/Owner";
import OwnerRepo from "../infra/repositories/OwnerRepo"
import { Image } from "../types/Image";
import Connection from "../infra/database/Connection";
import CreateOwner from "../application/usecase/CreateOwner";
import GetOwner from "../application/usecase/GetOwner";

export default function CreateApp(connection: Connection ) {
    const app = express();
    app.use(express.json());
    const upload = multer({ dest: 'image/' });
    

    // preciso do id do microcomputador, a imagem no form-data, horario
    app.post('/image', upload.single("image"), (req: any, res: any) => {
        try {
            if(!req.file) throw new Error("No image uploaded");
            const image: Image = {
                file: req.file,
                date: new Date(),
            }
            console.log("image:", image);
            res.send("nada");
        } catch (error) {
            console.error("Error in /image:", error);
            res.status(400).send("erro");
        }
    });

    app.post('/owner', async (req: any, res: any) => {
        try {
            if(!req.body) throw new Error("No data sent");
            const data = req.body;

            const newOwner: OwnerCadastro = new OwnerCadastro(
                data.address, 
                data.name, 
                data.email, 
                data.password
            )
            const ownerRepo = new OwnerRepo(connection.getConnection());
            const createOwner = new CreateOwner(ownerRepo);
            const id = await createOwner.execute(newOwner);
            res.status(200).send(id);
        } catch (error) {
            console.error("Error in post /owner:", error);
            res.send("erro");
        }
    });

    app.get('/owner/:email', async (req: any, res: any) => {
        try {
            const data: string = req.params.email;
            const ownerRepo = new OwnerRepo(connection.getConnection());
            const getOwner = new GetOwner(ownerRepo);
            const owner: Owner = await getOwner.execute(data);
            res.status(200).send(owner);
        } catch (error) {
            console.error("Error in get /owner:", error);
            res.status("401").send("Couldn't find the owner");
        }
    });

    app.post('/bowl', (req: any, res: any) => {
        const data = req.body
        res.send("nada:",data);
    });

    return app 
}