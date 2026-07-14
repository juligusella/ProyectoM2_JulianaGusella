const express = require("express");
const router = express.Router();

const { 
    getAllPosts,
    getPostById,
    getPostsByAuthor,
    createPost,
    deletePost,
    updatePost
} = require('../controllers/posts.controller');

router.get("/", getAllPosts);
router.get("/author/:authorId", getPostsByAuthor);
router.get("/:id", getPostById);
router.post("/", createPost);
router.delete("/:id", deletePost);
router.put("/:id", updatePost);

module.exports = router;