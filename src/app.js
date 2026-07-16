const express = require("express");
const app = express();

const authorsRoutes = require("./routes/authors.routes");
const postsRoutes = require("./routes/posts.routes");
const errorHandler = require("./middlewares/errorHandler");

const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const swaggerDocument = YAML.load('./openapi.yaml');

app.use(express.json());

app.get("/", (req, res) => {
    res.json({ message: "Bienvenido a la API de Miniblog" });
});

app.use("/authors", authorsRoutes);
app.use("/posts", postsRoutes);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use(errorHandler);

module.exports = app;
