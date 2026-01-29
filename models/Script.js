const mongoose = require("mongoose");

const ScriptSchema = new mongoose.Schema({
  title: String,
  content: String,
  author: {
    id: mongoose.Schema.Types.ObjectId,
    username: String
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Script", ScriptSchema);
