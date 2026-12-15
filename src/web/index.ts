
import Connection from "../infra/database/Connection";
import DatabaseConnection from "../infra/database/DatabaseConnection";
import CreateApp from "./CreateApp";
import path from "path";
import fs from "fs";
import https from "https";

const sslOptions = {
    key: fs.readFileSync(path.resolve('./certs/server.local+2-key.pem')),
    cert: fs.readFileSync(path.resolve('./certs/server.local+2.pem')),
};

(async () => {
    const connection: Connection = new DatabaseConnection(); 
    await connection.connect();
    const app = CreateApp(connection);
    https.createServer(sslOptions, app).listen(7770, () => {
        console.log('Server running on https://localhost');
    });
})();