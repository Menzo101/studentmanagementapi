import mongoose from "mongoose";

const userAuthSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true,
        trim: true,

    },
    userName: {
        type: String,
        unique: [true, "username already exist"],
        lowercase: [true, "username must be in lowercase"],
        trim: true
    },
    email: {
        type: String,
        required: true,
        match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"],
        trim: true
    },
    password: {
        type: String,
        required: true,
        minlength: [6, "your password must be atleast 6 character"],
        trim: true
    },
    enum: {
        type: String,
        enum: ["active", "inactive"],
        default: "active"
    },
    confirmPassword: {
        type: String,
        required: true,
        minlength: [6, "your password must be atleast 6 character"]


    },
    phoneNumber: {
        type: String,
        trim: true

    }
}, { timestamps: true })

const AuthUser = mongoose.model("AuthUser", userAuthSchema);// model;
export default AuthUser;