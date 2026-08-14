import mongoose from "mongoose";

const studentSubjectSchema = new mongoose.Schema({
    firstName:{
        type:String,
        required:true
    },
     lastName:{
        type:String,
        required:true
    },
     age:{
        type:Number,
        required:true
    },
       image:{
        type:String,
    
    },
 subject:{
    type:String
 },


}, {timestamps:true})

const User = mongoose.model("User", studentSubjectSchema);
export default User;
