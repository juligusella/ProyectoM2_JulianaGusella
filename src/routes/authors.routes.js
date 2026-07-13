const express = require("express");
const router = express.Router();

const { 
    getAllAuthors,
    getAuthorById,
    createAuthor,
    deleteAuthor,
    updateAuthor
} = require('../controllers/authors.controller');

router.get("/", getAllAuthors);
router.get("/:id", getAuthorById);
router.post("/", createAuthor);
router.delete("/:id", deleteAuthor);
router.put("/:id", updateAuthor);

module.exports = router;

