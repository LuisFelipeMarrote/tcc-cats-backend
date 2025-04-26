import multer from "multer";
import express from "express";
import Owner from "../domain/entities/Owner";
import OwnerRepo from "../infra/repositories/OwnerRepo"
import { Address } from "../types/Address";
import { Image } from "../types/Image";
import Connection from "../infra/database/Connection";
import DatabaseConnection from "../infra/database/DatabaseConnection";
import CreateOwner from "../application/usecase/CreateOwner";

//const connection: Connection = new DatabaseConnection(); 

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

app.post('/usuario', (req: any, res: any) => {
    try {
        if(!req.body) throw new Error("No data sent");
        const data = req.body;
        const newAddress: Address = {
            cep: data.address.cep, 
            numero: data.address.numero, 
            complemento: data.address.complemento,
        }

        const newOwner: Owner = new Owner(
            newAddress, 
            data.name, 
            data.email, 
            data.password
        )

        const ownerRepo = new OwnerRepo(connection.getConnection());
        const createOwner = new CreateOwner(ownerRepo);
        createOwner.execute(newOwner);
        res.send("nada2");
    } catch (error) {
        console.error("Error in post /usuario:", error);
        res.send("erro");
    }
})

/*
id_mc 

*/
app.post('/bowl', (req: any, res: any) => {
    const data = req.body
    res.send("nada:",data);
})

app.listen(7770, () =>{
    console.log("Ta rodando.")
});