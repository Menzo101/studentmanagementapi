import bcrypt from "bcryptjs";
import AuthUser from "../models/authuser.js";
import jwt from "jsonwebtoken";


export const registerStudent = async (req, res) => {
    try {
        const { fullName, email, password, confirmPassword, phoneNumber, userName } = req.body;
        // check  if a user exist;
        const existingUser = await AuthUser.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ success: false, message: "email already Exist" })
        }
        // hash password 
        const hashPassword = await bcrypt.hash(password, 10)// hash user password;
        // create userData object;
        const newUser = await AuthUser.create({
            fullName,
            email,
            userName,
            password: hashPassword,
            confirmPassword: hashPassword,
            phoneNumber
        })
        res.status(201).json({ success: true, message: "Registration successful", data: newUser })



    } catch (error) {
        console.log(error.message);
        res.status(400).json({ message: error.message })
    }
}

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await AuthUser.findOne({ email });
        if (!user) {
            return res.status(400).json({ success: true, message: "invalid email or password" });

        }
        // compare the newpassword with the hash password we save in the database;
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ success: false, message: "invalid email or password" })
        }
        const token = jwt.sign({
            id: user.id,
            email: user.email,

        }, process.env.secret_pin, { expiresIn: "1hr" })
        res.cookie("token", token, {
            httpOnly: true,
            sameSite: "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        });
        res.status(200).json({ success: true, message: "you can proceed on the app", token, data: user })

    } catch (error) {
        console.log(error.message);
        res.status(400).json({ message: error.message })
    }
}

export const showProfile = async (req, res) => {
    try {
        const userInfo = await AuthUser.findById(req.user.id).select("-password");
        res.status(200).json({ success: true, data: userInfo })
    }
    catch (error) {
        console.log(error.message);
        res.status(400).json({ message: error.message });
    }
}

export const logout = async (req, res) => {
    try {
        res.clearCookie("token");
        res.status(200).json({ success: true, message: "logout successfully" })
    }
    catch (error) {
        console.log(error.message);
        res.status(400).json({ message: error.message });
    }
}