const { 
    getAllAuthorsService,
    getAuthorByIdService,
    createAuthorService,
    deleteAuthorService,
    updateAuthorService
 } = require("../services/authors.service");

const getAllAuthors = async (req, res, next) => {
    try {
        const authors = await getAllAuthorsService();
        res.json(authors);
    }   catch (error) {
        next(error);
    }
};

const getAuthorById = async (req, res, next) => {
    try {
        const id = Number(req.params.id);

        const author = await getAuthorByIdService(id);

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

        const author = await createAuthorService(name, email);

        res.status(201).json(author);
    }   catch (error) {
        next(error);
    }
};

const deleteAuthor = async (req, res, next) => {
    try {
        const id = Number(req.params.id);

        const deletedRows = await deleteAuthorService(id);

        if (!deletedRows) {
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
                message: "Todos los campos son obligatorios",    
            });
        }

        const author = await updateAuthorService(id, name, email);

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

module.exports = { 
    getAllAuthors,
    getAuthorById,
    createAuthor,
    deleteAuthor,
    updateAuthor,    
};    

