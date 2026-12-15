require("dotenv").config();
import multer from "multer";
import path from "path";
import cors from "cors";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";
import express from "express";
import fs from "fs";

import Owner, { OwnerCreateDTO } from "../domain/entities/Owner";
import OwnerRepo from "../infra/repositories/OwnerRepo";
import Connection from "../infra/database/Connection";
import CreateOwner from "../application/usecase/CreateOwner";
import Login from "../application/usecase/Login";
import BowlRepo from "../infra/repositories/BowlRepo";
import Bowl, { RegisterBowl } from "../domain/entities/Bowl";
import BowlRepoInterface from "../infra/repositories_interface/BowlRepoInterface";
import CreateBowl from "../application/usecase/Bowl/CreateBowl";
import GetAllBowls from "../application/usecase/Bowl/GetAllBowls";
import IdentificationModelRepo from "../infra/repositories/IdentificationModelRepo";
import CreateRule, { RuleCreateDTO } from "../application/usecase/Rules/CreateRule";
import RuleRepo from "../infra/repositories/RuleRepo";
import RuleRepoInterface from "../infra/repositories_interface/RuleRepoInterface";
import UpdateRule, { RuleUpdateDTO } from "../application/usecase/Rules/UpdateRule";
import S3Storage from "../infra/repositories/S3Storage";
import GatoRepoInterface from "../infra/repositories_interface/GatoRepoInterface";
import GatoRepo from "../infra/repositories/GatoRepo";
import CreateGato from "../application/usecase/Gato/CreateGato";
import GetAllGatos from "../application/usecase/Gato/GetAllGatos";
import UpdateGato from "../application/usecase/Gato/UpdateGato";
import DeleteGato from "../application/usecase/Gato/DeleteGato";
import GetRulesByOwnerId from "../application/usecase/Rules/GetRulesByOwnerId";
import CreateAuthAccess from "../application/usecase/AuthorizationAccess/CreateAuthAccess";
import AuthAccessRepo from "../infra/repositories/AuthAccessRepo";
import AuthAccessRepoInterface from "../infra/repositories_interface/AuthAccessRepoInterface";
import CreatePhotoResource from "../application/usecase/PhotoResource/CreatePhotoResource";
import PhotoResourceRepo from "../infra/repositories/PhotoResourceRepo";
import PhotoResourceRepoInterface from "../infra/repositories_interface/PhotoResourceRepoInterface";
import Activate from "../application/usecase/Activate";
import GetAuthAccessByIdOwner from "../application/usecase/AuthorizationAccess/GetAuthAccessByIdOwner";
import DeleteAuthAccess from "../application/usecase/AuthorizationAccess/DeleteAuthAccess";
import GetPhotoResource from "../application/usecase/PhotoResource/GetPhotoResource";
import Photo from "../domain/entities/Photo";
import PhotoLogRepo from "../infra/repositories/PhotoLogRepo";
import PhotoLogRepoInterface from "../infra/repositories_interface/PhotoLogRepoInterface";
import GetPhotoLogsByDate from "../application/usecase/PhotoLog/GetPhotoLogsByDate";
import DeleteRule from "../application/usecase/Rules/DeleteRule";
import DeleteBowl from "../application/usecase/Bowl/DeleteBowl";
import UpdateBowl from "../application/usecase/Bowl/UpdateBowl";
import { photoStorageBase, resolvePhotoPath } from "../infra/filesystem/PhotoStoragePath";

const JWT_SECRET: string = process.env.JWT_SECRET!;

function authenticateToken(req: any, res: any, next: any) {
	if (req.method === "OPTIONS") return res.sendStatus(200); // allow preflight

	const token = req.cookies.token; // or from header: req.headers['authorization']
	if (!token) return res.status(401).json({ message: "Unauthorized" });

	try {
		const decoded = jwt.verify(token, JWT_SECRET);
		req.user = decoded; // Attach user data to the request
		next(); // Allow request to continue
	} catch (err) {
		return res.status(403).json({ message: "Forbidden: Invalid token" });
	}
}

export default function CreateApp(connection: Connection) {
	const app = express();
	app.use(cookieParser());
	app.use(express.json());

	const corsOptions = {
		origin: ["https://localhost:5173", "https://127.0.0.1:5173"],
		credentials: true,
		methods: ["GET", "POST", "PUT", "DELETE"],
		allowedHeaders: ["Content-Type", "Authorization"],
		preflightContinue: false,
		optionsSuccessStatus: 204,
	};

	app.use(cors(corsOptions));

	// persist the files in disk
	const upload = multer({ dest: resolvePhotoPath("image") });
	// only save image in memory
	const storage = multer.memoryStorage();
	const compare = multer({ storage: storage });

	const ruleRepo: RuleRepoInterface = new RuleRepo(connection.getConnection());
	const gatoRepo: GatoRepoInterface = new GatoRepo(connection.getConnection());
	const bowlRepo: BowlRepoInterface = new BowlRepo(connection.getConnection());
	const accessRepo: AuthAccessRepoInterface = new AuthAccessRepo(connection.getConnection());
	const photoResourceRepo: PhotoResourceRepoInterface = new PhotoResourceRepo(
		connection.getConnection(),
	);
	const photoLogRepo: PhotoLogRepoInterface = new PhotoLogRepo(connection.getConnection());

	app.get("/test", async (req: any, res: any) => {
		res.status(200).send("oi, rasp :)");
	});

	app.post("/owner", async (req: any, res: any) => {
		try {
			if (!req.body) throw new Error("No data sent");
			const data = req.body;

			const newOwner: OwnerCreateDTO = {
				address: data.address,
				name: data.name,
				email: data.email,
				password: data.password,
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

	app.post("/login", async (req: any, res: any) => {
		try {
			if (!req.body) throw new Error("No data sent");
			const data = req.body;
			const ownerRepo = new OwnerRepo(connection.getConnection());
			const login = new Login(ownerRepo);
			const owner: Owner = await login.execute(data.email, data.password);
			const id = owner.id;
			const token = jwt.sign({ id }, JWT_SECRET, { expiresIn: "1h" });

			res.cookie("token", token, {
				httpOnly: true,
				sameSite: "None",
				maxAge: 3600000, // 1 hour
				secure: true,
			});
			res.status(200).send(owner);
		} catch (error) {
			console.error("Error in post /login:", error);
			res.status(400).send("Couldn't find the owner");
		}
	});

	// BOWL

	app.post("/bowl", authenticateToken, async (req: any, res: any) => {
		try {
			if (!req.body) throw new Error("No data sent");
			const data = req.body;

			const newBowl: RegisterBowl = new RegisterBowl(
				data.typeOfFood,
				data.location,
				req.user.id,
				data.id_hardware,
			);

			const createBowl = new CreateBowl(bowlRepo);
			const id = await createBowl.execute(newBowl);
			res.status(200).send(id);
		} catch (error) {
			console.error("Error in post /bowl:", error);
			res.status(400).send("erro");
		}
	});

	app.get("/bowl", authenticateToken, async (req: any, res: any) => {
		try {
			const getAllBowls = new GetAllBowls(bowlRepo);
			const bowls: Bowl[] = await getAllBowls.execute(req.user.id);
			res.status(200).send(bowls);
		} catch (error) {
			console.error("Error in get /bowl:", error);
			res.status(400).send("erro");
		}
	});

	app.put("/bowl", authenticateToken, async (req: any, res: any) => {
		try {
			if (!req.body) throw new Error("No data sent");
			const data = req.body;
			if (!data.id) throw new Error("No id for bowl entity.");
			const registerBowl: RegisterBowl = new RegisterBowl(
				data.typeOfFood,
				data.location,
				req.user.id,
				data.id_hardware,
			);

			const updateBowl = new UpdateBowl(bowlRepo);
			await updateBowl.execute(data.id, registerBowl);
			res.status(200).send();
		} catch (error) {
			console.error("Error in put /bowl:", error);
			res.status(400).send("erro");
		}
	});

	app.delete("/bowl/:id", authenticateToken, async (req: any, res: any) => {
		try {
			const deleteBowl = new DeleteBowl(bowlRepo);
			const id_bowl = req.params.id;
			await deleteBowl.execute(req.user.id, id_bowl);
			res.status(200).send();
		} catch (error) {
			console.error("Error in delete /bowl:", error);
			res.status(400).send("erro");
		}
	});

	// GATO

	app.post("/gato", authenticateToken, async (req: any, res: any) => {
		try {
			if (!req.body) throw new Error("No data sent");
			const data = req.body;

			const newGato: any = {
				name: data.name,
				age: data.age,
				id_owner: req.user.id,
			};

			const createGato = new CreateGato(gatoRepo);
			const gato = await createGato.execute(newGato);
			res.status(200).send(gato);
		} catch (error) {
			console.error("Error in post /gato:", error);
			res.status(400).send("erro");
		}
	});

	app.get("/gato", authenticateToken, async (req: any, res: any) => {
		try {
			const owner_id = req.user.id;

			const getAllGatos = new GetAllGatos(gatoRepo);
			const data: any[] | null = await getAllGatos.execute(owner_id);
			res.status(200).send(data);
		} catch (error) {
			console.error("Error in get /gato:", error);
			res.status(400).send("erro");
		}
	});

	app.put("/gato", authenticateToken, async (req: any, res: any) => {
		try {
			if (!req.body) throw new Error("No data sent");

			const data = req.body;
			const gato = {
				id: data.id,
				name: data.name,
				age: data.age,
				id_owner: req.user.id,
			};

			const updateGato = new UpdateGato(gatoRepo);
			const newGato: any = await updateGato.execute(gato);
			res.status(200).send(newGato);
		} catch (error) {
			console.error("Error in put /gato:", error);
			res.status(400).send("erro");
		}
	});

	app.delete("/gato/:id", authenticateToken, async (req: any, res: any) => {
		try {
			if (!req.params.id) throw new Error("No data sent");
			const id = req.params.id;

			const deleteGato = new DeleteGato(gatoRepo);
			await deleteGato.execute(id);

			res.status(200).send();
		} catch (error) {
			console.error("Error in delete /gato:", error);
			res.status(400).send("erro");
		}
	});

	// RULES

	app.post("/rules", authenticateToken, async (req: any, res: any) => {
		try {
			if (!req.body) throw new Error("No data sent");
			const data = req.body;
			const newRule: RuleCreateDTO = {
				window: data.window,
				quantity: data.quantity,
				name: data.name,
				id_owner: req.user.id,
			};

			const createRule = new CreateRule(ruleRepo);
			const id = await createRule.execute(newRule);
			res.status(200).send(id);
		} catch (error) {
			console.error("Error in post /rule:", error);
			res.status(400).send(error);
		}
	});

	app.get("/rules", authenticateToken, async (req: any, res: any) => {
		try {
			const id_owner = req.user.id;
			const getRule = new GetRulesByOwnerId(ruleRepo);
			const rules = await getRule.execute(id_owner);
			res.status(200).send(rules);
		} catch (error) {
			console.error("Error in get /rule:", error);
			res.status(400).send(error);
		}
	});

	app.put("/rules", authenticateToken, async (req: any, res: any) => {
		try {
			if (!req.body) throw new Error("No data sent");
			const data = req.body;
			const ruleUpdate: RuleUpdateDTO = {
				id: data.id,
				window: data.window,
				quantity: data.quantity,
				name: data.name,
				id_owner: data.id_cat,
			};

			const updateRule = new UpdateRule(ruleRepo);
			const ruleUpdated: any = await updateRule.execute(ruleUpdate);
			res.status(200).send(ruleUpdated);
		} catch (error) {
			console.error("Error in put /rules:", error);
			res.status(400).send(error);
		}
	});

	app.delete("/rules/:id", authenticateToken, async (req: any, res: any) => {
		try {
			const id = req.params.id;
			const id_owner = req.user.id;
			const deleteRule = new DeleteRule(ruleRepo);
			await deleteRule.execute(id, id_owner);
			res.status(200).send();
		} catch (error) {
			console.error("Error in delete /rule:", error);
			res.status(400).send(error);
		}
	});

	// ACCESS

	app.post("/access", authenticateToken, async (req: any, res: any) => {
		try {
			const id_owner = req.user.id;
			const data = {
				id_gato: req.body.id_gato,
				id_bowl: req.body.id_bowl,
				id_rule: req.body.id_rule,
			};

			const createAuthAccess = new CreateAuthAccess(gatoRepo, bowlRepo, ruleRepo, accessRepo);

			const access = await createAuthAccess.execute(
				id_owner,
				data.id_gato,
				data.id_bowl,
				data.id_rule,
			);

			res.status(200).send(access);
		} catch (error) {
			console.error("Error in post /access:", error);
			res.status(400).send(error);
		}
	});

	app.get("/access", authenticateToken, async (req: any, res: any) => {
		try {
			const id_owner = req.user.id;

			const getAuthAccessByIdOwner = new GetAuthAccessByIdOwner(
				gatoRepo,
				bowlRepo,
				ruleRepo,
				accessRepo,
			);

			const data = await getAuthAccessByIdOwner.execute(id_owner);

			res.status(200).send(data);
		} catch (error) {
			console.error("Error in post /access:", error);
			res.status(400).send(error);
		}
	});

	app.delete("/access/:id", authenticateToken, async (req: any, res: any) => {
		try {
			const id = req.params.id;

			const deleteAuthAccess = new DeleteAuthAccess(accessRepo);
			await deleteAuthAccess.execute(id);

			res.status(200).send("Ok");
		} catch (error) {
			console.error("Error in post /access:", error);
			res.status(400).send(error);
		}
	});

	//PHOTO RESOURCE

	app.post(
		"/photoresource",
		upload.single("image"),
		authenticateToken,
		async (req: any, res: any) => {
			try {
				if (!req.file) throw new Error("No image uploaded");
				const data = {
					path: path.relative(photoStorageBase(), req.file.path),
					format: req.file.mimetype,
					id_resource: req.body.id_resource,
					date: new Date(),
					id_owner: req.user.id,
				};

				const createPhotoResource = new CreatePhotoResource(photoResourceRepo);
				const result = await createPhotoResource.execute(data);
				res.status(200).send(result);
			} catch (error) {
				console.error("Error in post /photoresouce:", error);
				res.status(400).send(error);
			}
		},
	);

	app.get("/gato/photo/:id", authenticateToken, async (req: any, res: any) => {
		try {
			const gato_id = req.params.id;
			const getPhotoResource = new GetPhotoResource(photoResourceRepo);
			const photo: Photo = await getPhotoResource.execute(gato_id);
			if (!photo.getPath()) throw new Error("No image uploaded");
			const filePath = resolvePhotoPath(photo.getPath());
			const readStream = fs.createReadStream(filePath);
			readStream.on("error", (err) => {
				console.error("Stream error:", err);
				res.status(404).send("File not found");
			});
			readStream.pipe(res);
		} catch (error) {
			console.error("Error in get /gato/photo/:id:", error); //treat the error better here
			res.status(400).send("erro");
		}
	});

	//LOG

	app.get("/log/:date", authenticateToken, async (req: any, res: any) => {
		try {
			const date: string = req.params.date;
			const getPhotoResource = new GetPhotoLogsByDate(photoLogRepo, new S3Storage());
			const dateNow = new Date(Number(date));
			const urls: string[] = await getPhotoResource.execute(dateNow, req.user.id);
			if (!urls) throw new Error("No logs");
			res.status(200).send(urls);
		} catch (error) {
			console.error("Error in get /log/:date:", error); //treat the error better here
			res.status(400).send("erro");
		}
	});

	//ACTIVATE TEST

	app.post("/image", compare.single("image"), async (req: any, res: any) => {
		try {
			if (!req.file) throw new Error("No image uploaded");
			const activate = new Activate(
				new S3Storage(),
				photoLogRepo,
				photoResourceRepo,
				new IdentificationModelRepo(),
				accessRepo,
				ruleRepo,
				bowlRepo,
			);
			const id_hardware = req.id || "12345";
			const fileBuffer = await activate.execute(req.file, id_hardware);
			res.set("Content-Type", "image/jpeg");
			res.status(200).send(fileBuffer);
		} catch (error) {
			console.error("Error in /image:", error);
			res.status(400).send("erro");
		}
	});

	return app;
}
