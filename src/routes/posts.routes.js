const express = require("express");
const router = express.Router();

const { 
    getAllPosts,
    getPostById,
    createPost,
    deletePost,
    updatePost
} = require('../controllers/posts.controller');

router.get("/", getAllPosts);
router.get("/:id", getPostById);
router.post("/", createPost);
router.delete("/:id", deletePost);
router.put("/:id", updatePost);

module.exports = router;