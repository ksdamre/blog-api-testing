const Post = require("../models/postModel");
const Like = require("../models/likeModel");
const mongoose = require("mongoose");

// Business Logic
exports.likepost = async (req, res) => {
    try {
        const { post, user } = req.body;
        const like = new Like({
            post,
            user,
        });

        const savedLike = await like.save();

        //Find the post by ID,Add likes to the post's from likes array
        const updatedPost = await Post.findByIdAndUpdate(
            post,
            { $push: { likes: savedLike._id } },
            { new: true }//its return the updated post not the previous
        )
            .populate("likes")
            .exec()

        res.json({
            updatedPost,
        })

    }
    catch (error) {
        return res.status(400).json({
            error: "Error while fetching post"
        });
    }
}

// Unlike a post

exports.unlikePost = async (req, res) => {
    try {
        const { post,like } = req.body;

        // Check whether postId is valid
        // if (!mongoose.Types.ObjectId.isValid(post)) {
        //     return res.status(400).json({
        //         message: "Invalid post ID"
        //     });
        // }

        // Find the Like document
        const deletedLike = await Like.findOneAndDelete({
            post: post,
            _id : like        
        });

        // if (!deletedLike) {
        //     return res.status(404).json({
        //         message: "Like not found"
        //     });
        // }

        // Remove the Like ID from the Post's likes array
        const updatedPost = await Post.findByIdAndUpdate(
            post,
            {
                $pull: {
                    likes: deletedLike._id
                }
            },
            { new:true }
        );

        res.json({
            post : updatedPost
        });

    } catch (error) {
        console.error(error);

        return res.status(400).json({
            error: "Error while unliking post"
        });
    }
};