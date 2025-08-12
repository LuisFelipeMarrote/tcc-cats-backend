require('dotenv').config();
import multer from "multer";
import path from "path";
import cors from "cors";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import express from "express";
import fs from 'fs';

import Owner, { OwnerCreateDTO } from "../domain/entities/Owner";
import OwnerRepo from "../infra/repositories/OwnerRepo"
import Connection from "../infra/database/Connection";
import CreateOwner from "../application/usecase/CreateOwner";
import Login from "../application/usecase/Login";
import BowlRepo from "../infra/repositories/BowlRepo";
import Bowl, { RegisterBowl } from "../domain/entities/Bowl";
import BowlRepoInterface from "../infra/repositories_interface/BowlRepoInterface";
import CreateBowl from "../application/usecase/CreateBowl";
import GetAllBowls from "../application/usecase/GetAllBowls";
import Cat, { CatCreateDTO, CatUpdateDTO } from "../domain/entities/Cat";
import CatRepo from "../infra/repositories/CatRepo";
import CatRepoInterface from "../infra/repositories_interface/CatRepoInterface";
import CreateCat from "../application/usecase/CreateCat";
import GetAllCats from "../application/usecase/GetAllCats";
import AddCatPhoto from "../application/usecase/AddCatPhoto";
import GetCatById from "../application/usecase/GetCatById";
import UpdateCat from "../application/usecase/UpdateCat";
import DeleteCat from "../application/usecase/DeleteCat";
import UpdateCatPhoto from "../application/usecase/UpdateCatPhoto";
import ImageRepoInterface from "../infra/repositories_interface/ImageRepoInterface";
import IdentificationModel from "../infra/repositories/IdentificationModel";
import CreateRule, { RuleCreateDTO } from "../application/usecase/Rules/CreateRule";
import RuleRepo from "../infra/repositories/RuleRepo";
import RuleRepoInterface from "../infra/repositories_interface/RuleRepoInterface";
import GetRule, { RuleGetDTO } from "../application/usecase/Rules/GetRule";
import UpdateRule, { RuleUpdateDTO } from "../application/usecase/Rules/UpdateRule";
import S3Storage from "../infra/repositories/S3Storage";
import OpenContainer from "../application/usecase/OpenContainer";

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
        origin: ['https://localhost:5173', 'https://127.0.0.1:5173'], 
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'DELETE'],
        allowedHeaders: ['Content-Type', 'Authorization'],
        preflightContinue: false,
        optionsSuccessStatus: 204
    };

    app.use(cors(corsOptions));

    // persist the files in disk 
    const upload = multer({ dest: 'image/' });
    // only save image in memory
    const storage = multer.memoryStorage();
    const compare =  multer({ storage: storage });


    app.get('/test', async (req: any, res: any) => {
        res.status(200).send("oi, rasp :)");
    });

    app.post('/image', compare.single("image"), async (req: any, res: any) => {
        try {
            console.log("teste");
            if(!req.file) throw new Error("No image uploaded");
            const openContainer = new OpenContainer(new S3Storage(), new CatRepo(connection.getConnection()), new IdentificationModel(), new CatRepo(connection.getConnection()));
            const fileBuffer = await openContainer.execute(req.file, '6815372c2636ca797dab385a');
            res.set('Content-Type', 'image/jpeg');
            res.status(200).send(fileBuffer);
        } catch (error) {
            console.error("Error in /image:", error);
            res.status(400).send("erro");
        }
    });

    app.post('/owner', async (req: any, res: any) => {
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
            // pq diabos eu to madando o owner todo?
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
            res.status(400).send("erro");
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
            res.status(400).send("erro");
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
            res.status(400).send("erro");
        }
    });

    app.get('/cat', authenticateToken, async (req: any, res: any) => {    
        try {
            const owner_id = req.user.id;            
            const catRepo: CatRepoInterface = new CatRepo(connection.getConnection());
            const getAllBowls = new GetAllCats(catRepo);
            const cats: Cat[] | null = await getAllBowls.execute(owner_id);
            if(cats == null) return res.status(200).send({})
            const data = cats.map((cat: Cat) => {
                return cat.toObject();
            })
            res.status(200).send(data);
        } catch (error) {
            console.error("Error in post /bowl:", error);
            res.status(400).send("erro");
        }
    });

    app.put('/cat', authenticateToken, async (req: any, res: any) => {    
        try {
            if(!req.body) throw new Error("No data sent");
            const data = req.body;
            const cat: CatUpdateDTO = {
                name: data.name, 
                age: data.age, 
                id_bowl: data.id_bowl,
                id_owner: req.user.id,
            };
            
            const catRepo: CatRepoInterface = new CatRepo(connection.getConnection());
            const updateCat = new UpdateCat(catRepo);
            const newCat: Cat = await updateCat.execute(cat, data.id);
            res.status(200).send(newCat.toObject());
        } catch (error) {
            console.error("Error in put /cat:", error);
            res.status(400).send("erro");
        }
    });

    app.delete('/cat/:id', authenticateToken, async (req: any, res: any) => {    
        try {
            if(!req.params.id) throw new Error("No data sent");
            const id = req.params.id;
            const catRepo: CatRepoInterface = new CatRepo(connection.getConnection());
            const deleteCat = new DeleteCat(catRepo);
            await deleteCat.execute(id);
            res.status(200).send();
        } catch (error) {
            console.error("Error in delete /cat:", error);
            res.status(400).send("erro");
        }
    });

    // CAT'S PHOTO

    app.post('/cat/photo', authenticateToken, upload.single("image"), async (req: any, res: any) => {
        try {
            if(!req.file) throw new Error("No image uploaded");
            const imagePath = req.file.path;
            const data = req.body;
            const cat_id = data.id;
            const catImageRepo: ImageRepoInterface = new CatRepo(connection.getConnection());
            const addCatPhoto = new AddCatPhoto(catImageRepo);
            await addCatPhoto.execute(cat_id, imagePath);
            res.status(200).send();
        } catch (error) {
            console.error("Error in post /cat/photo:", error);
            res.status(400).send("erro");
        }
    });

    app.get('/cat/photo/:id', authenticateToken, async (req: any, res: any) => {
        try {
            const cat_id = req.params.id;
            const catRepo: CatRepoInterface = new CatRepo(connection.getConnection());
            const getCatById = new GetCatById(catRepo);
            const cat: Cat = await getCatById.execute(cat_id);
            if(!cat.photo) throw new Error("No image uploaded");
            const filePath = path.join("/home/luisf/tcc-cats/tcc-cats-backend/", cat.photo);
            const readStream = fs.createReadStream(filePath);
            readStream.on('error', (err) => {
                console.error('Stream error:', err);
                res.status(404).send('File not found');
            });
            readStream.pipe(res);
        } catch (error) {
            console.error("Error in get /cat/photo/:id:", error); //treat the error better here
            res.status(400).send("erro");
        }
    });

    app.put('/cat/photo', authenticateToken, upload.single("image"), async (req: any, res: any) => {
        try {
            if(!req.file) throw new Error("No image uploaded.");
            const imagePath = req.file.path;
            const data = req.body;
            const cat_id = data.id;
            const catPhotoRepo: ImageRepoInterface = new CatRepo(connection.getConnection());
            const addCatPhoto = new UpdateCatPhoto(catPhotoRepo);
            const photo: string | null = await addCatPhoto.execute(cat_id, imagePath);
            if(!photo) throw new Error("Couldn't save the image.");
            res.status(200).send(photo); // ta retornando o path para a imagem.
        } catch (error) {
            console.error("Error in put /cat/photo:", error);
            res.status(400).send("erro");
        }
    });

    // RULES

    app.post('/rule', authenticateToken, async (req: any, res: any) => {    
        try {
            if(!req.body) throw new Error("No data sent");
            const data = req.body;
            const newRule: RuleCreateDTO = {
                window: data.window, 
                maxWindowsPerDay: data.maxWindowsPerDay, 
                id_cat: data.id_cat,
                id_bowl: data.id_bowl,
            };

            const ruleRepo: RuleRepoInterface = new RuleRepo(connection.getConnection());
            const createRule = new CreateRule(ruleRepo);
            const id = await createRule.execute(newRule);
            res.status(200).send(id);
        } catch (error) {
            console.error("Error in post /rule:", error);
            res.status(400).send(error);
        }
    });

    app.get('/rule', authenticateToken, async (req: any, res: any) => {
        try {
            const data = req.body; 
            const ruleGetDTO: RuleGetDTO = {
                id_cat: data.id_cat,
                id_bowl: data.id_bowl,
            };      
            const ruleRepo: RuleRepoInterface = new RuleRepo(connection.getConnection());
            const getRule = new GetRule(ruleRepo);
            const rule = await getRule.execute(ruleGetDTO);
            res.status(200).send(rule);
        } catch (error) {
            console.error("Error in get /rule:", error);
            res.status(400).send(error);            
        }
    })

    app.put('/rule', authenticateToken, async (req: any, res: any) => {    
        try {
            if(!req.body) throw new Error("No data sent");
            const data = req.body;
            const ruleUpdate: RuleUpdateDTO = {
                id: data.id ,
                window: data.window ,
                maxWindowsPerDay: data.maxWindowsPerDay ,
                id_cat: data.id_cat ,
                id_bowl: data.id_bowl ,
            };
            
            const ruleRepo: RuleRepoInterface = new RuleRepo(connection.getConnection());
            const updateRule = new UpdateRule(ruleRepo);
            const ruleUpdated: any = await updateRule.execute(ruleUpdate);
            res.status(200).send(ruleUpdated);
        } catch (error) {
            console.error("Error in put /rule:", error);
            res.status(400).send(error);
        }
    });
    
    return app 
}