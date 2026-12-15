import request from 'supertest';
import Owner from '../src/domain/entities/Owner';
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
    
    it('POST /owner - should create a owner', async () => {
        const response = await request(app)
            .post('/owner')
            .send({
                    "address": { 
                        "cep": "25023-15", 
                        "numero": 246, 
                        "complemento": "perto"}, 
                    "name": "luis", 
                    "email": "teste@gmail.com", 
                    "password": "4321"
                });
        id = response.body;
        expect(response.status).toBe(200);
    });
        
    it('POST /login - should return status 200', async () => {
        const response = await request(app)
            .post('/login')
            .send({
                "email": "teste@gmail.com", 
                "password": "4321"
            });

        const owner: Owner = new Owner(
            id,
            { 
                cep: "25023-15", 
                numero: 246, 
                complemento: "perto"
            },
            "teste@gmail.com", 
            "luis", 
            "4321"
        )
        expect(response.body).toMatchObject(owner);
        expect(response.status).toBe(200);
    });

    // it('DELETE /api/user - should fail when no name is provided', async () => {
    //     const response = await request(app)
    //         .post('/api/user')
    //         .send({});

    //     expect(response.status).toBe(400);
    //     expect(response.body).toHaveProperty('error', 'Name is required');
    // });
});


