const Comment = require("../models/Comment");


exports.getComments = async (req, res) => {
    const comments = await Comment.find({ scriptId: req.params.scriptId });
    res.json(comments);
};

exports.addComment = async (req, res) => {
    const comment = await Comment.create({
        scriptId: req.params.scriptId,
        content: req.body.content,
        author: req.user.username
    });
    res.json(comment);
};


exports.deleteComment = async (req, res) => {
    const comment = await Comment.findById(req.params.Id);
    
    if (!comment) {
        return res.status(404).json({ error: "Comment not found" });
    }

    // Check if user is Admin OR the owner of the comment
    if (req.user.isAdmin || comment.author === req.user.username) {
        await Comment.findByIdAndDelete(req.params.Id);
        return res.json({ message: "Comment removed successfully" });
    }

    return res.status(403).json({ error: "Not authorized to delete this comment" });
};