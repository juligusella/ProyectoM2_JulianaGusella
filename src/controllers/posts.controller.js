const pool = require('../config/db');

const getAllPosts = async (req, res, next) => {
    try {
        const result = await pool.query('SELECT * FROM posts');
        res.json(result.rows);
    }   catch (error) {
        next(error);
    }
};

const getPostById = async (req, res, next) => {
    try {
        const id = Number(req.params.id);

        const result = await pool.query(
            'SELECT * FROM posts WHERE id = $1',
            [id]
        );

        const post = result.rows[0];

        if (!post) {
            return res.status(404).json({ 
                message: "Publicación no encontrada" 
            });
        }

        res.json(post);
    }   catch (error) {
        next(error);
    }
};

const getPostsByAuthor = async (req, res, next) => {
    try {
        const authorId = Number(req.params.authorId);
   
        const result = await pool.query(
            'SELECT * FROM posts WHERE author_id = $1',
            [authorId]
        );

        res.json(result.rows);
    }   catch (error) {
        next(error);
    }
};

const createPost = async (req, res, next) => {
    try {
    
        const { title, content, authorId } = req.body;

        if (!title || !content || !authorId) {
            return res.status(400).json({
                message: "Todos los campos son obligatorios"
            });
        }

        const result = await pool.query(
            `INSERT INTO posts (title, content, author_id) 
             VALUES ($1, $2, $3) 
             RETURNING *`,
            [title, content, authorId]
        );
    
        res.status(201).json(result.rows[0]);
    }   catch (error) {
        next(error);
    }
}; 

const deletePost = async (req, res, next) => {
    try {
        const id = Number(req.params.id);

        const result = await pool.query(
            'DELETE FROM posts WHERE id = $1',
            [id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({ 
                message: "Publicación no encontrada" 
            });
        }

        res.sendStatus(204); 
    }   catch (error) {
        next(error);
    }
};

const updatePost = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        const { title, content, authorId } = req.body;

        if (!title || !content || !authorId) {
            return res.status(400).json({
                message: "Todos los campos son obligatorios"
            });
        }

        const result = await pool.query(
            `UPDATE posts
             SET title = $1, 
                 content = $2, 
                 author_id = $3 
            WHERE id = $4 
            RETURNING *`,
            [title, content, authorId, id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({ 
                message: "Publicación no encontrada" 
            });
        }

        res.json(result.rows[0]);
    }   catch (error) {
        next(error);
    }
};

module.exports = { 
    getAllPosts,
    getPostById,
    getPostsByAuthor,
    createPost,
    deletePost,
    updatePost    
};    
