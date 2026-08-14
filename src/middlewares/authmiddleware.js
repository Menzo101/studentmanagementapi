import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

export const authMiddlewares = (req, res, next) => {
    try {
        // get the token fom the req body
        const token = req.cookies.token;
        console.log(token);

        //check if the token exist;
        if (!token) {
            return res.status(400).json({ success: false, message: "no token found !" })
        }
        // verify token ;
        const decoded = jwt.verify(token, process.env.secret_pin);
        req.user = decoded;
        next();

    } catch (error) {
        console.log(error.message);
        res.status(500).json({ message: error.message })
    }
}