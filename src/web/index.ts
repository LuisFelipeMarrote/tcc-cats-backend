
import Connection from "../infra/database/Connection";
import DatabaseConnection from "../infra/database/DatabaseConnection";
import CreateApp from "./CreateApp";

(async () => {
    const connection: Connection = new DatabaseConnection(); 
    await connection.connect();
    const app = CreateApp(connection);
    app.listen(7770, () =>{
        console.log("Ta rodando.")
    });
})();