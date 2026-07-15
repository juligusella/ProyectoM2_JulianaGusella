const {
    getAllPostsService,
    getPostByIdService,
    getPostsByAuthorService,
    createPostService,
    deletePostService,
    updatePostService
} = require('../services/posts.service');

const getAllPosts = async (req, res, next) => {
    try {
        const posts = await getAllPostsService();
        res.json(posts);
    }   catch (error) {
        next(error);
    }
};

const getPostById = async (req, res, next) => {
    try {
        const id = Number(req.params.id);

        const post = await getPostByIdService(id);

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
        const author_id = Number(req.params.authorId);
   
        const posts = await getPostsByAuthorService(author_id);

        res.json(posts);
    }   catch (error) {
        next(error);
    }
};

const createPost = async (req, res, next) => {
    try {
    
        const { title, content, author_id } = req.body;

        if (!title || !content || !author_id) {
            return res.status(400).json({
                message: "Todos los campos son obligatorios"
            });
        }

        const post = await createPostService(title, content, author_id);

        res.status(201).json(post);
    }   catch (error) {
        next(error);
    }
}; 

const deletePost = async (req, res, next) => {
    try {
        const id = Number(req.params.id);

        const post = await deletePostService(id);

        if (!post) {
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
        const { title, content, author_id } = req.body;

        if (!title || !content || !author_id) {
            return res.status(400).json({
                message: "Todos los campos son obligatorios"
            });
        }

        const post = await updatePostService(id, title, content, author_id);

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

module.exports = { 
    getAllPosts,
    getPostById,
    getPostsByAuthor,
    createPost,
    deletePost,
    updatePost    
};    
