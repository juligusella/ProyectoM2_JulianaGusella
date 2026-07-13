const authors = require ('../data/authors');

const getAllAuthors = (req, res) => {
    res.json(authors);
};
    
const getAuthorById = (req, res) => {
    const id = Number(req.params.id);

    const author = authors.find(author => author.id === id);

    if (!author) {
        return res.status(404).json({ 
            message: "Autor no encontrado" 
        });
    }

    res.json(author);
};

const createAuthor = (req, res) => {
    const { name, email, bio } = req.body;

    if (!name || !email || !bio) {
        return res.status(400).json({
            message: "Todos los campos son obligatorios"
        });
    }

    const newAuthor = {
        id: authors.length + 1,
        name,
        email,
        bio
    };

    authors.push(newAuthor);

    res.status(201).json(newAuthor);
}; 

const deleteAuthor = (req, res) => {
    const id = Number(req.params.id);

    const index = authors.findIndex(author => author.id === id);

    if (index === -1) {
        return res.status(404).json({ 
            message: "Autor no encontrado" 
        });
    }

    authors.splice(index, 1);

    res.status(204).send(); 
};

const updateAuthor = (req, res) => {
    const id = Number(req.params.id);
    const { name, email, bio } = req.body;

    const author = authors.find(author => author.id === id);

    if (!author) {
        return res.status(404).json({ 
            message: "Autor no encontrado" 
        });
    }

    author.name = name || author.name;
    author.email = email || author.email;
    author.bio = bio || author.bio;

    res.json(author);
};

module.exports = { 
    getAllAuthors,
    getAuthorById,
    createAuthor,
    deleteAuthor,
    updateAuthor    
};    

