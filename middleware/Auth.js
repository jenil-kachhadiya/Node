const jwt = require("jsonwebtoken");
const Faculty = require("../models/Faculty.model");

exports.Token = async (req, res, next) => {
    try {
        let authorization = req.headers.authorization;
        if (!authorization) {
            return res.status(401).json({ message: "Token not found" });
        }
        let token = authorization.split(" ")[1];
        let decoded = jwt.verify(token, process.env.SECRET_KEY);
        let faculty = await Faculty.findById(decoded.id);

        if (!faculty) {
            return res.status(401).json({ message: "Invalid token" });
        }
        req.faculty = faculty;
        next();
    } catch (error) {
        return res.status(401).json({ message: "Token error", error: error.message });
    }
};