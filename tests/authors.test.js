const request = require('supertest');
const app = require('../src/app');
const initTestDb = require('../src/config/initTestDb');

beforeEach(async () => {
    await initTestDb();
});

describe('GET /authors', () => {
    test('deberia responder con status 200', async () => {

        const response = await request(app)
            .get('/authors');

        expect(response.statusCode).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body.length).toBeGreaterThan(0);
    });
});

describe('GET /authors/:id', () => {
    test('deberia responder con status 200 para un autor existente', async () => {

        const response = await request(app)
            .get('/authors/2');

        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveProperty('id');
        expect(response.body).toHaveProperty('name');
        expect(response.body).toHaveProperty('email');
        expect(response.body.id).toBe(2);
    });

    test('deberia responder con status 404 para un autor inexistente', async () => {
       
        const response = await request(app)
            .get('/authors/999');

        expect(response.statusCode).toBe(404);
        expect(response.body.message).toBe('Autor no encontrado');
    }); 
});

describe('POST /authors', () => {
    test('deberia crear un nuevo autor', async () => {

        const newAuthor = {
            name: "Autor de Prueba",
            email: "autorprueba@test.com"
        };

        const response = await request(app)
            .post('/authors')
            .send(newAuthor);

        expect(response.statusCode).toBe(201);
        expect(response.body).toHaveProperty('id');
        expect(response.body.name).toBe(newAuthor.name);
        expect(response.body.email).toBe(newAuthor.email);
    });
});

describe('PUT /authors/:id', () => {
    test('deberia actualizar un autor existente', async () => { 

        const updatedAuthor = {
            name: "Autor Actualizado de Prueba",
            email: "autoractualizado@test.com"
        };

        const response = await request(app)
            .put('/authors/2')
            .send(updatedAuthor);

        expect(response.statusCode).toBe(200);
        expect(response.body.id).toBe(2);
        expect(response.body.name).toBe(updatedAuthor.name);
        expect(response.body.email).toBe(updatedAuthor.email);
    });

    test('deberia responder con status 404 para un autor inexistente', async () => {
       
        const response = await request(app)
            .put('/authors/999')
            .send({
                name: "Autor Inexistente",
                email: "autorinexistente@test.com"
            });

        expect(response.statusCode).toBe(404);
        expect(response.body.message).toBe('Autor no encontrado');
    });
});

describe('DELETE /authors/:id', () => {
    test('deberia eliminar un autor existente', async () => {
        
        const response = await request(app)
            .delete('/authors/2');

        expect(response.statusCode).toBe(204);
    });

    test('deberia responder con status 404 para un autor inexistente', async () => {

        const response = await request(app)
            .delete('/authors/999');

        expect(response.statusCode).toBe(404);
        expect(response.body.message).toBe('Autor no encontrado');
    });
});

