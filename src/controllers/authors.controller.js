const authors = require ('../data/authors');

const pool = require('../config/db');

const getAllAuthors = async (req, res) => {
    const result = await pool.query('SELECT * FROM authors');
    res.json(result.rows);
};

const getAuthorById = async (req, res) => {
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
};


const createAuthor = async (req, res) => {
    const { name, email } = req.body;

    if (!name || !email ) {
        return res.status(400).json({
            message: "Todos los campos son obligatorios"
        });
    }

    const result = await pool.query(
        'INSERT INTO authors (name, email) VALUES ($1, $2) RETURNING *',
        [name, email]
    );

    const newAuthor = result.rows[0];

    res.status(201).json(newAuthor);
}; 

const deleteAuthor = async (req, res) => {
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
};

const updateAuthor = async (req, res) => {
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
};

module.exports = { 
    getAllAuthors,
    getAuthorById,
    createAuthor,
    deleteAuthor,
    updateAuthor    
};    

