const mongoose=require("mongoose");

const productSchema=new mongoose.Schema({
    productName:{
        type:String,
        required:true
    },
    productCatagory:{
        type:String,
        required:true
    },
    productGender:{
        type:String,
        required:true
    },
    productDescription:{
        type:String,
        required:true
    },
    productPrice:{
        type:Number,
        required:true
    },
    productImg:{
        type:String,
        required:true
    },
    rating:{
        type:Number,
        default:0

    },
    reviews:[{
        user:{
           type:mongoose.Schema.Types.ObjectId,
           ref:"User"
        },
        comment:{
            type:String,
            required:true
        },
        rating:{
            type:Number,
            required:true

        }
    }],
    },{
        timestamps:true
    }
);



const Product=mongoose.model("Product",productSchema);
module.exports=Product