const User=require("../Models/userModel")
const Order=require("../Models/orderModel")
const {validationResult}=require('express-validator');
const { default: mongoose } = require("mongoose");

const AddCart=async(req,res)=>{
try {
    const productId=req.params.productId;
    const userId=req.user.id;

    const user=await User.findById(userId);

    if(user.cart.includes(productId)){
        return res.status(400).json({message:"Product already in your cart"})
    }
    
    user.cart=[...user.cart,productId]
    const cartItemsCount=user.cart.length;
    await user.save();
    return res.status(200).json({message:"Product add to your cart ",cartItemsCount})

} catch (error) {
    console.log("Server Error"+error.message);
    return res.status(500).json({message:"Internal Server error"})
}
}

const CartItems=async(req,res)=>{
 
    try {
        const userId=req.user.id;
        const cartItems=await User.findById(userId).populate("cart")
        if(!cartItems){
            return res.status(404).json({message:"Your Cart is Empty"})
        }
             
        return res.status(200).json(cartItems.cart)
    } catch (error) {
        console.log("Server Error"+error.message);
        return res.status(500).json({message:"Internal Server Error"})
    }

}

const RemoveCartItem=async(req,res)=>{
 
    try {
        const userId=req.user.id;
        const productId=req.params.productId;
    
        const updateCart=await User.findByIdAndUpdate(userId,
            {$pull:{
                cart:productId
            }},
            {new:true}
        )
        const cartItems=updateCart.cart
        const cartLength=updateCart.cart.length
    
        return res.status(200).json({message:"Items remove from cart successfull",cartItems,cartLength},)
    } catch (error) {
        console.log("Server Error"+error.message);
        return res.status(500).json({message:"Internal Server Error"})
    }

}

const CartItemsCounter=async(req,res)=>{
  try {
    const userId=req.user.id;
    const user=await User.findById(userId);
    
    const cartItemsCount=user.cart.length;
    return res.status(200).json(cartItemsCount)

  } catch (error) {
    console.log("Server error",error.message)
    return res.status(500).json({message:"Internal Server Error"})
  }
}

const PlaceOrder=async(req,res)=>{
    try {
        const errors=validationResult(req)
        if(!errors.isEmpty()){
            return res.status(400).json(errors.mapped())
        }
        const userId=req.user.id;
        const {username,email,phoneNo,address}=req.body;
        const user=await User.findById(userId).populate("cart")
        const cartItems=user.cart;
         
        let totalPrice=0;
        cartItems.forEach(item=>(
            totalPrice=totalPrice+item.productPrice
        ))
        
        const products=cartItems.map(item=>(
            {
            prouctId:item._id,
            productName:item.productName,
            productPrice:item.productPrice,
            productImg:item.productImg
            }
        ))
    
        const order=new Order({
            username:username,
            email:email,
            phoneNo:phoneNo,
            address:address,
            user:userId,
            products:products,
            totalPrice:totalPrice
        })

        await order.save();
        user.cart=[];
        await user.save()
        return res.status(200).json({message:"Order placed successfull!"})

    
    } catch (error) {
             console.log("Server Error",error.message)
             return res.status(500).json({message:"Internal Server Error"})
    }
}

const UserOrders=async(req,res)=>{
    try {
        const userId=new mongoose.Types.ObjectId(req.user.id);
        const orders=await Order.find({user:userId})

        if (!orders || orders.length === 0) {
          return res.status(404).json({ message: "No orders found" });
        }
        
        return res.status(200).json(orders)
    } catch (error) {
        console.log("Server Error",error.message)
        return res.status(500).json({message:"Internal Server Error"})
    }
}

const CalculateBill=async(req,res)=>{
   try {
    let subtotal=0;
    const userId=req.user.id
    const user=await User.findById(userId).populate("cart");
    const cartItems=user.cart;
    cartItems.forEach(item=>(
        subtotal=subtotal+item.productPrice
    ))
    const total=subtotal+10;
    return res.status(200).json({total,subtotal})
    
   } catch (error) {
        console.log("Server error",error.message)
        return res.status(500).json({message:"Internal Server Error"})
   }
}
exports.AddCart=AddCart
exports.CartItems=CartItems
exports.RemoveCartItem=RemoveCartItem
exports.CartItemsCounter=CartItemsCounter
exports.PlaceOrder=PlaceOrder
exports.CalculateBill=CalculateBill
exports.UserOrders=UserOrders