const pool = require('../config/db');

const getAllAuthors = async (req, res, next) => {
    try {
        const result = await pool.query('SELECT * FROM authors');
        res.json(result.rows);
    }   catch (error) {
        next(error);
    }
};

const getAuthorById = async (req, res, next) => {
    try {
        const id = Number(req.params.id);

        const result = await pool.query(
            'SELECT * FROM authors WHERE id = $1',
            [id]
        );

        const author = result.rows[0];

        if (!author) {
            return res.status(404).json({ 
                message: "Autor no encontrado" 
            });
        }

        res.json(author);
    }   catch (error) {
        next(error);
    }
};

const createAuthor = async (req, res, next) => {
    try {
        const { name, email } = req.body;

        if (!name || !email ) {
            return res.status(400).json({
                message: "Todos los campos son obligatorios"
            });
        }

        const result = await pool.query(
            `INSERT INTO authors (name, email) 
             VALUES ($1, $2) 
             RETURNING *`,
            [name, email]
        );

        res.status(201).json(result.rows[0]);
    }   catch (error) {
        next(error);
    }
};

const deleteAuthor = async (req, res, next) => {
    try {
        const id = Number(req.params.id);

        const result = await pool.query(
            'DELETE FROM authors WHERE id = $1',
            [id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({ 
                message: "Autor no encontrado" 
            });
        }

        res.sendStatus(204);
    }   catch (error) {
        next(error);
    }
};

const updateAuthor = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        const { name, email } = req.body;

        if (!name || !email ) {
            return res.status(400).json({
                message: "Todos los campos son obligatorios"    
            });
        }

        const result = await pool.query(
            `UPDATE authors
             SET name = $1, 
             email = $2 
             WHERE id = $3 
             RETURNING *`,
            [name, email, id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({ 
                message: "Autor no encontrado" 
            });
        }

        res.json(result.rows[0]);
    }   catch (error) {
        next(error);
    }
};

module.exports = { 
    getAllAuthors,
    getAuthorById,
    createAuthor,
    deleteAuthor,
    updateAuthor    
};    

