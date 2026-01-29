const mongoose = require("mongoose");

const CommentSchema = new mongoose.Schema({
  scriptId: mongoose.Schema.Types.ObjectId,
  content: String,
  author: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Comment", CommentSchema);
