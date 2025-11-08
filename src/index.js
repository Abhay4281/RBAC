const express = require("express");
const dotenv = require("dotenv").config();
const dbConnect = require("./config/dbConnect");
const authRoutes =require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const app = express();
dbConnect();

//Middlewares
app.use(express.json());

//Routes
app.use("/api/auth",authRoutes);
app.use("/api/users",userRoutes);
//Start
const PORT= process.env.PORT || 7002;
app.listen(PORT,()=>{
    console.log(`server is running on ${PORT}`);
});
