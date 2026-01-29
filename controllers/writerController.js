const Writer = require("../models/Writer");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = async (req, res) => {
    const hashedPassword = await bcrypt.hash(req.body.password, 10);

    const writer = await Writer.create({
        username: req.body.username,
        email: req.body.email,
        password: hashedPassword
    });

    res.json({ message: "Registration successful" });
}; // <--- Check this brace

exports.login = async (req, res) => {
    const writer = await Writer.findOne({ email: req.body.email });
    if (!writer)
        return res.status(404).json({ error: "User not found" });

    const isValid = await bcrypt.compare(req.body.password, writer.password);
    if (!isValid)
        return res.status(401).json({ error: "Invalid password" });

    const token = jwt.sign(
        { id: writer._id, isAdmin: writer.isAdmin, username: writer.username },
        process.env.JWT_SECRET
    );

    res.json({
        token,
        isAdmin: writer.isAdmin
    });
};