import request from 'supertest';
import DatabaseConnection from "../src/infra/database/DatabaseConnection";
import CreateApp from '../src/web/CreateApp';

describe('API Endpoints', () => {
    let app;
    let id;

    it('Create a connection ', async () => {
        const connection = new DatabaseConnection();
        await connection.connect();
        app = CreateApp(connection)
    });
    
    it('POST /rule - should create a rule', async () => {
        const response = await request(app)
            .post('/rule')
            .send({
                "window": 4,
                "maxWindowsPerDay": 3, 
                "id_cat": "68211966a4be877582794f31",
                "id_bowl": "681fe1894a37305dcc6f0349"
            });
            
        id = response.body;
        expect(response.status).toBe(200);
    });

});