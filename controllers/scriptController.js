const Script = require("../models/Script");

exports.getScripts = async (req, res) => {
  res.json(await Script.find());
};

exports.getScript = async (req, res) => {
  res.json(await Script.findById(req.params.id));
};

exports.addScript = async (req, res) => {
  const script = await Script.create({
    ...req.body,
    author: { id: req.user.id, username: req.user.username }
  });
  res.json(script);
};

exports.updateScript = async (req, res) => {
  const script = await Script.findById(req.params.id);
  if (script.author.id.toString() !== req.user.id)
    return res.status(403).json({ message: "Not allowed" });

  Object.assign(script, req.body);
  res.json(await script.save());
};

exports.deleteScript = async (req, res) => {
  const script = await Script.findById(req.params.id);
  if (!script) return res.status(404).json({ message: "Post not found" });

  // Requirement: Admin can delete any post, Users delete only their own
  if (req.user.isAdmin || script.author.id.toString() === req.user.id) {
    await Script.findByIdAndDelete(req.params.id);
    return res.json({ message: "Script deleted successfully" });
  }

  res.status(403).json({ message: "Not authorized to delete this post" });
};
