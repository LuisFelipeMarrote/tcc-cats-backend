require('dotenv').config();
import multer from "multer";
import express from "express";
import Owner, { OwnerCadastro } from "../domain/entities/Owner";
import OwnerRepo from "../infra/repositories/OwnerRepo"
import { Image } from "../types/Image";
import Connection from "../infra/database/Connection";
import CreateOwner from "../application/usecase/CreateOwner";
import Login from "../application/usecase/Login";
import cors from "cors";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import BowlRepo from "../infra/repositories/BowlRepo";
import Bowl, { RegisterBowl } from "../domain/entities/Bowl";
import BowlRepoInterface from "../domain/repositories_interface/BowlRepoInterface";
import CreateBowl from "../application/usecase/CreateBowl";
import GetAllBowls from "../application/usecase/GetAllBowls";
import { RegisterCat } from "../domain/entities/Cat";
import CatRepo from "../infra/repositories/CatRepo";
import CatRepoInterface from "../domain/repositories_interface/CatRepoInterface";
import CreateCat from "../application/usecase/CreateCat";

const JWT_SECRET : string= process.env.JWT_SECRET!;

function authenticateToken(req: any, res: any, next: any) {
    if (req.method === 'OPTIONS') return res.sendStatus(200); // allow preflight
    
    const token = req.cookies.token; // or from header: req.headers['authorization']
    if (!token) return res.status(401).json({ message: 'Unauthorized' });
    
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        req.user = decoded; // Attach user data to the request
        next(); // Allow request to continue
    } catch (err) {
        return res.status(403).json({ message: 'Forbidden: Invalid token' });
    }
}

export default function CreateApp(connection: Connection ) {
    const app = express();
    app.use(cookieParser());
    app.use(express.json());
    const corsOptions = {
        origin: 'https://localhost:5173', 
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'DELETE'],
        allowedHeaders: ['Content-Type', 'Authorization'],
        preflightContinue: false,
        optionsSuccessStatus: 204
    };
    app.use(cors(corsOptions));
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
            );
            const ownerRepo = new OwnerRepo(connection.getConnection());
            const createOwner = new CreateOwner(ownerRepo);
            const id = await createOwner.execute(newOwner);
            res.status(200).send(id);
        } catch (error) {
            console.error("Error in post /owner:", error);
            res.status(400).send("erro");
        }
    });

    app.post('/login', async (req: any, res: any) => {
        try {
            if(!req.body) throw new Error("No data sent");
            const data = req.body;
            const ownerRepo = new OwnerRepo(connection.getConnection());
            const login = new Login(ownerRepo);
            const owner: Owner = await login.execute(data.email, data.password);
            const id = owner.id
            const token = jwt.sign({ id }, JWT_SECRET, { expiresIn: '1h' });

            res.cookie('token', token, {
              httpOnly: true,
              sameSite: 'None',
              maxAge: 3600000, // 1 hour
              secure: true,
            });

            res.status(200).send(owner);
        } catch (error) {
            console.error("Error in post /login:", error);
            res.status(400).send("Couldn't find the owner");
        }
    });

    app.post('/bowl', authenticateToken, async (req: any, res: any) => {    
        try {
            if(!req.body) throw new Error("No data sent");
            const data = req.body;

            const newBowl: RegisterBowl = new RegisterBowl(
                data.typeOfFood, 
                data.location, 
                req.user.id,
            );
            const bowlRepo: BowlRepoInterface = new BowlRepo(connection.getConnection());
            const createBowl = new CreateBowl(bowlRepo);
            const id = await createBowl.execute(newBowl);
            res.status(200).send(id);
        } catch (error) {
            console.error("Error in post /bowl:", error);
            res.status(204).send("erro");
        }
    });

    app.get('/bowl', authenticateToken, async (req: any, res: any) => {    
        try {
            const bowlRepo: BowlRepoInterface = new BowlRepo(connection.getConnection());
            const getAllBowls = new GetAllBowls(bowlRepo);
            const bowls: Bowl[] = await getAllBowls.execute(req.user.id);
            res.status(200).send(bowls);
        } catch (error) {
            console.error("Error in post /bowl:", error);
            res.status(204).send("erro");
        }
    });

    app.post('/cat', authenticateToken, async (req: any, res: any) => {    
        try {
            if(!req.body) throw new Error("No data sent");
            const data = req.body;

            const newCat: RegisterCat = new RegisterCat(
                data.name, 
                data.age, 
                data.id_bowl,
            );
            const catRepo: CatRepoInterface = new CatRepo(connection.getConnection());
            const createCat = new CreateCat(catRepo);
            const id = await createCat.execute(newCat);
            res.status(200).send(id);
        } catch (error) {
            console.error("Error in post /cat:", error);
            res.status(204).send("erro");
        }
    });

    return app 
}

