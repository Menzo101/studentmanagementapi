import dotenv from "dotenv";
dotenv.config();
import express from "express";
import mongoose from "mongoose";
import cookieParser from "cookie-parser"
import studentRoutes from "./src/routers/studentRouters.js";
import authRoutes from "./src/routers/authrouters.js";
const app = express();

app.use(cookieParser());

// database connection;

const database = process.env.database_link;
const connectDB = async () => {
  try {
    mongoose.connect(database)
      .then(() => console.log("MongoDB Connected ✅"))
      .catch((err) => console.log("Full Error ❌:", err))
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

connectDB();

//  middlewares in express

app.use(express.json());// middleware the communication between the client and the server wont work 
//this is the json configuration; 


//  app.get("/user/:id", (req,res)=>{
//    const pathUrl = req.params.id;
//     console.log(pathUrl);
//  })


// routing in express
app.use("/api/v1", studentRoutes);
app.use("/api/v1", authRoutes)


app.listen(4040, () => {
  console.log("server running on port 4040")
})

