const mongoose=require('mongoose');
const bcrypt=require("bcryptjs")

const userSchema=new mongoose.Schema({

username:{
    type:String,
    required:true
},
email:{
    type:String,
    required:true,
    unique:true
},
password:{
    type:String,
    required:true
},
adress:{
    type:String,
    required:true
},
profileImg:{
    type:String,
    required:false
},
role:{
    type:String,
    default:"user",
    required:true
},
cart:[{
    type: mongoose.Schema.Types.ObjectId, 
    ref:"Product"
}]

})

userSchema.pre('save',async function(next){
    
    if(!this.isModified("password")) next()
     
    try {
        this.password=await bcrypt.hash(this.password,10)
        next()
    } catch (error) {
        next(error)
    }    

})
const User=mongoose.model("User",userSchema);
module.exports=User