const express=require("express");
const app=express();
const cors=require('cors')
const path = require("path");
require('dotenv').config()

const ConnectDB=require("./db")
const authRouter=require("./routes/authRoutes")
const productRoutes=require("./routes/productRoutes")
const userRouter=require("./routes/userRoutes")
const adminRoutes=require("./routes/adminRoutes")

app.use(cors({
  origin:"http://localhost:5173",
  credentials:true
}))
app.use(express.urlencoded({extended:true}))
app.use(express.json());



app.use("/uploads", express.static(path.join(__dirname, "uploads")));


app.use("/auth",authRouter)
app.use("/product",productRoutes)
app.use("/user",userRouter)
app.use("/admin",adminRoutes)



const startServer=async()=>{
    await ConnectDB();
    app.listen(process.env.PORT,()=>{
    console.log("Server is running on port",process.env.PORT)
})

}

startServer();