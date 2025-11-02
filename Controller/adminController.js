const Product = require("../Models/productModel");
const Order= require("../Models/orderModel")
const { validationResult } = require("express-validator");

const CreateProduct = async (req, res) => {
  try {
    // Check validation errors
    let errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.mapped() });
    }

    // Extract fields
    const { productName, productPrice, productCatagory, productGender, productDescription } = req.body;
    const productImg = req.file ? req.file.path : null;

    // Create product
    await Product.create({
      productName,
      productPrice,
      productCatagory,
      productGender,
      productDescription,
      productImg,
    });

    return res.status(200).json({ message: "Product Created Successfully!" });
  } catch (error) {
    console.log("Server Error " + error.message);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

const DeleteProduct=async(req,res)=>{
 try {
  const productId=req.params.productId;

  const deleteProduct=await Product.findByIdAndDelete(productId);

  if(!deleteProduct){
    return res.status(400).json({message:"Delete Product Failed"})
  }
  return res.status(200).json({message:"Delete Product Successfull"})
 } catch (error) {
    console.log("Server error"+error.message);
    return res.status(500).json({message:"Internal Server Error"})
 }
}

const AllProducts=async(req,res)=>{
try {
    
    const allProducts=await Product.find().sort({createdAt:-1});
    if(!allProducts){
        return res.status(404).json({message:"Products not found"})
    }
    return res.status(200).json(allProducts)
} catch (error) {
    console.log("Server error"+error.message);
    return res.status(500).json({message:"Internal Server Error"})
}
}

const AllOrders=async(req,res)=>{
try {    
    const allOrders=await Order.find();
    if(!allOrders){
        return res.status(404).json({message:"Orders not found"})
    }
    return res.status(200).json(allOrders)
} catch (error) {
    console.log("Server error"+error.message);
    return res.status(500).json({message:"Internal Server Error"})
}
}

const UpdateStatus=async(req,res)=>{
try {    
    const orderId=req.params.orderId;
    const {status}=req.body;
    
    const order=await Order.findByIdAndUpdate(orderId,
      {
        $set:{
          status
        }
      },{new:true}
    )

    return res.status(200).json({message:"Order status update successfull"})

} catch (error) {
    console.log("Server error"+error.message);
    return res.status(500).json({message:"Internal Server Error"})
}
}




exports.CreateProduct = CreateProduct;
exports.DeleteProduct=DeleteProduct
exports.AllProducts=AllProducts
exports.AllOrders=AllOrders
exports.UpdateStatus=UpdateStatus