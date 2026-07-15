const request = require('supertest');
const app = require('../src/app');
const initTestDb = require('../src/config/initTestDb');

beforeEach(async () => {
    await initTestDb();
});

describe('GET /posts', () => {
    test('deberia responder con status 200', async () => {
        const response = await request(app).get('/posts');
        expect(response.statusCode).toBe(200);
    });
});

describe('GET /posts/:id', () => {
    test('deberia responder con status 200 para un id valido', async () => {
        const response = await request(app).get('/posts/2');
        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveProperty('id');
        expect(response.body).toHaveProperty('title');
        expect(response.body).toHaveProperty('content');
        expect(response.body.id).toBe(2);   
    });

    test('deberia responder con status 404 para un id invalido', async () => {
        const response = await request(app).get('/posts/999');
        expect(response.statusCode).toBe(404);
        expect(response.body.message).toBe('Publicación no encontrada');
    });
});

describe("POST /posts", () => {
    test("deberia crear un nuevo post", async () => {
        
        const newPost = {
            title: "Nuevo Post de Prueba",
            content: "Este es el contenido del nuevo post de prueba.",
            author_id: 2
        };

        const response = await request(app)
            .post("/posts")
            .send(newPost);

        expect(response.statusCode).toBe(201);
        expect(response.body).toHaveProperty("id");
        expect(response.body.title).toBe(newPost.title);
        expect(response.body.content).toBe(newPost.content);
        expect(response.body.author_id).toBe(newPost.author_id);
    });
});

describe("PUT /posts/:id", () => {
    test("deberia actualizar un post existente", async () => {

        const updatedPost = {
            title: "Post Actualizado de Prueba",
            content: "Este es el contenido actualizado.",
            author_id: 2
        };

        const response = await request(app)
            .put("/posts/2")
            .send(updatedPost);

        expect(response.statusCode).toBe(200);
        expect(response.body.id).toBe(2);
        expect(response.body.title).toBe(updatedPost.title);
        expect(response.body.content).toBe(updatedPost.content);
        expect(response.body.author_id).toBe(updatedPost.author_id);
    });

    test("deberia responder con status 404 para un id invalido", async () => {

        const response = await request(app)
            .put("/posts/999")
            .send({
                title: "Titulo",
                content: "Cntenido.",
                author_id: 2
            });

        expect(response.statusCode).toBe(404);
        expect(response.body.message).toBe("Publicación no encontrada");
    });
});

describe("DELETE /posts/:id", () => {
    test("deberia eliminar un post existente", async () => {

        const response = await request(app)
            .delete("/posts/2");

        expect(response.statusCode).toBe(204);
    });

    test("deberia responder con status 404 para un id invalido", async () => {
        
        const response = await request(app)
            .delete("/posts/999");

        expect(response.statusCode).toBe(404);
        expect(response.body.message).toBe("Publicación no encontrada");
    });
});

describe ("GET /posts/author/:authorId", () => {
    test("deberia responder con los posts de un autor", async () => {

        const response = await request(app)
            .get("/posts/author/2");

        expect(response.statusCode).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body.length).toBeGreaterThan(0);

        response.body.forEach(post => {
            expect(post.author_id).toBe(2);
        });
    });
});
