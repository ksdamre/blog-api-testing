// import express
const express = require("express");
const router = express.Router();

//Import Controller
const { createComment } = require("../controllers/CommentController");
const { createPost, getAllPosts } = require("../controllers/postController")
const {likepost,unlikePost} = require("../controllers/LikeController")

//Mapping create
router.post("/comments/create", createComment);
router.post("/posts/create", createPost);
router.post("/likes/like",likepost);
router.get("/posts", getAllPosts );
router.post("/likes/unlike",unlikePost);

//export
module.exports = router;