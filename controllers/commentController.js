// Import models
const Post = require("../models/postModel");
const Comment = require("../models/commentModel");

// Business logic
exports.createComment = async (req, res) => {
    try {
        // Fetch data from request body
        const { post, user, body } = req.body;

        // Creat a  comment object
        const comment = new Comment({
            post,
            user,
            body
        });

        // Save new comment(object) into database
        const savedComment = await comment.save();

        //Find the post by ID,Add comment ID to the post's comments array
        const updatedPost = await Post.findByIdAndUpdate(
            post,
            { $push: { comments: savedComment._id } },
            { new: true }//its return the updated post not the previous
        )
            .populate("comments")//it gives(all data) decription related to that id which was use in updating of the comment array
            .exec();

        res.json({
            post : updatedPost,
        });
        
    } catch (error) {
        console.error(error);

        return res.status(500).json({
            error: "Error while commenting post"
        })
    }
};