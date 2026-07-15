const pool = require("../config/db");

const getAllAuthorsService = async () => {
    const result = await pool.query("SELECT * FROM authors");
    return result.rows;
};

const getAuthorByIdService = async (id) => {
    const result = await pool.query(
        'SELECT * FROM authors WHERE id = $1',
        [id]
    );

    return result.rows[0];
};

const createAuthorService = async (name, email) => {
    const result = await pool.query(
        `INSERT INTO authors (name, email)
         VALUES ($1, $2)
         RETURNING *`,
        [name, email]
    );

    return result.rows[0];
};

const deleteAuthorService = async (id) => {
    const result = await pool.query(
        'DELETE FROM authors WHERE id = $1',
        [id]
    );

    return result.rowCount > 0;
};

const updateAuthorService = async (id, name, email) => {
    const result = await pool.query(
        `UPDATE authors
         SET name = $1, email = $2
         WHERE id = $3
         RETURNING *`,
        [name, email, id]
    );

    if (result.rows.length === 0) {
        return null;            
    }

    return result.rows[0];
};

module.exports = {
    getAllAuthorsService,
    getAuthorByIdService,
    createAuthorService,
    deleteAuthorService,
    updateAuthorService,
};




