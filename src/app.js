const express = require("express");
const app = express();

const authorsRoutes = require("./routes/authors.routes");

app.use(express.json());

app.get("/", (req, res) => {
    res.json({ message: "Bienvenido a la API de Miniblog" });
});

app.use("/authors", authorsRoutes);

module.exports = app;

const postsRoutes = require("./routes/posts.routes");

app.use("/posts", postsRoutes);