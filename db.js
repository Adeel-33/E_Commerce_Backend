const mongoose=require("mongoose");


const ConnectDB=async()=>{
    try {
       await  mongoose.connect(process.env.MONGO_URI);
       console.log("MongoDB connected Successfully")
    } catch (error) {
        console.log("MongoDb Connection Error"+error.message)
    }
}

module.exports=ConnectDB