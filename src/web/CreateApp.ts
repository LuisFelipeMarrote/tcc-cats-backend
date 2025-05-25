require('dotenv').config();
import multer from "multer";
import { spawn } from "child_process";
import path from "path";
import cors from "cors";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import express from "express";
import fs from 'fs';
import Owner, { OwnerCreateDTO } from "../domain/entities/Owner";
import OwnerRepo from "../infra/repositories/OwnerRepo"
import { Image } from "../types/Image";
import Connection from "../infra/database/Connection";
import CreateOwner from "../application/usecase/CreateOwner";
import Login from "../application/usecase/Login";
import BowlRepo from "../infra/repositories/BowlRepo";
import Bowl, { RegisterBowl } from "../domain/entities/Bowl";
import BowlRepoInterface from "../domain/repositories_interface/BowlRepoInterface";
import CreateBowl from "../application/usecase/CreateBowl";
import GetAllBowls from "../application/usecase/GetAllBowls";
import Cat, { CatCreateDTO } from "../domain/entities/Cat";
import CatRepo from "../infra/repositories/CatRepo";
import CatRepoInterface from "../domain/repositories_interface/CatRepoInterface";
import CreateCat from "../application/usecase/CreateCat";
import GetAllCats from "../application/usecase/GetAllCats";
import AddCatPhoto from "../application/usecase/AddCatPhoto";
import GetCatById from "../application/usecase/GetCatById";
import e from "express";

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
    app.post('/image', authenticateToken, (req: any, res: any) => {
        try {
            console.log(`file: ${req.file}`)
            if(!req.file) throw new Error("No image uploaded");
            const imagePath = req.file.path;
            
            const python = spawn('/home/luisf/siamese-env/bin/python', ['/home/luisf/vc/recognition.py', imagePath]);

            let output = '';

            python.stdout.on('data', (data) => {
                output += data.toString();
            });

            python.stderr.on('data', (data) => {
                console.error('Python error:', data.toString());
            });

            python.on('close', (code) => {
                if (code === 0) {
                res.json({ result: output.trim() });
                } else {
                res.status(500).json({ error: 'Python script failed.' });
                }
            });

        } catch (error) {
            console.error("Error in /image:", error);
            res.status(400).send("erro");
        }
    });

    app.post('/owner', authenticateToken, async (req: any, res: any) => {
        try {
            if(!req.body) throw new Error("No data sent");
            const data = req.body;

            const newOwner: OwnerCreateDTO = { 
                address: data.address, 
                name: data.name, 
                email: data.email, 
                password: data.password
            };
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

            const newCat: CatCreateDTO = {
                name: data.name, 
                age: data.age, 
                id_bowl: data.id_bowl,
                id_owner: req.user.id,
            };
            const catRepo: CatRepoInterface = new CatRepo(connection.getConnection());
            const createCat = new CreateCat(catRepo);
            const id = await createCat.execute(newCat);
            res.status(200).send(id);
        } catch (error) {
            console.error("Error in post /cat:", error);
            res.status(204).send("erro");
        }
    });

    app.get('/cat', authenticateToken, async (req: any, res: any) => {    
        try {
            const catRepo: CatRepoInterface = new CatRepo(connection.getConnection());
            const getAllBowls = new GetAllCats(catRepo);
            const cats: Cat[] = await getAllBowls.execute(req.user.id);
            res.status(200).send(cats);
        } catch (error) {
            console.error("Error in post /bowl:", error);
            res.status(204).send("erro");
        }
    });

    app.post('/cat/photo', upload.single("image"), async (req: any, res: any) => {
        try {
            if(!req.file) throw new Error("No image uploaded");
            const imagePath = req.file.path;
            const data = req.body;
            const cat_id = data._id;
            const catRepo: CatRepoInterface = new CatRepo(connection.getConnection());
            const addCatPhoto = new AddCatPhoto(catRepo);
            await addCatPhoto.execute(cat_id, imagePath);
            res.status(200).send();
        } catch (error) {
            console.error("Error in /cat/photo:", error);
            res.status(400).send("erro");
        }
    });

    app.get('/cat/photo/:id', authenticateToken, async (req: any, res: any) => {
        try {
            const cat_id = req.params.id;
            const catRepo: CatRepoInterface = new CatRepo(connection.getConnection());
            const getCatById = new GetCatById(catRepo);
            const cat: Cat = await getCatById.execute(cat_id);
            console.log(`${JSON.stringify(cat)}`)
            if(!cat.photo) throw new Error("No image uploaded");
            const filePath = path.join("/home/luisf/tcc-cats/tcc-cats-backend/", cat.photo);
            const readStream = fs.createReadStream(filePath);
            readStream.on('error', (err) => {
                console.error('Stream error:', err);
                res.status(404).send('File not found');
            });
            readStream.pipe(res);
        } catch (error) {
            console.error("Error in /cat/photo/:id:", error); //treat the error better here
            res.status(204).send("erro");
        }
    });

    return app 
}

