const posts = require ('../data/posts');

const getAllPosts = (req, res) => {
    res.json(posts);
};
    
const getPostById = (req, res) => {
    const id = Number(req.params.id);

    const post = posts.find(post => post.id === id);

    if (!post) {
        return res.status(404).json({ 
            message: "Publicación no encontrada" 
        });
    }

    res.json(post);
};

const createPost = (req, res) => {
    const { title, content, authorId } = req.body;

    if (!title || !content || !authorId) {
        return res.status(400).json({
            message: "Todos los campos son obligatorios"
        });
    }

    const newPost = {
        id: posts.length + 1,
        title,
        content,
        authorId
    };

    posts.push(newPost);

    res.status(201).json(newPost);
}; 

const deletePost = (req, res) => {
    const id = Number(req.params.id);

    const index = posts.findIndex(post => post.id === id);

    if (index === -1) {
        return res.status(404).json({ 
            message: "Publicación no encontrada" 
        });
    }

    posts.splice(index, 1);

    res.status(204).send(); 
};

const updatePost = (req, res) => {
    const id = Number(req.params.id);
    const { title, content, authorId } = req.body;

    const post = posts.find(post => post.id === id);

    if (!post) {
        return res.status(404).json({ 
            message: "Publicación no encontrada" 
        });
    }

    post.title = title || post.title;
    post.content = content || post.content;
    post.authorId = authorId || post.authorId;

    res.json(post);
};

module.exports = { 
    getAllPosts,
    getPostById,
    createPost,
    deletePost,
    updatePost    
};    
