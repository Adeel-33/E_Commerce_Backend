const express=require('express');
const userRouter=express.Router();
const { AddCart ,CartItems,RemoveCartItem,CartItemsCounter,PlaceOrder, CalculateBill, UserOrders} = require('../Controller/userController');
const {isAuthenticated}=require("../Controller/authController");
const {OrderValidator}=require("../Controller/Validation")




userRouter.post("/addCart/:productId",isAuthenticated,AddCart)
userRouter.get("/cartItems",isAuthenticated,CartItems)
userRouter.delete("/removeCartItem/:productId",isAuthenticated,RemoveCartItem)
userRouter.get("/cartItemsCount",isAuthenticated,CartItemsCounter)
userRouter.post("/placeOrder",isAuthenticated,OrderValidator,PlaceOrder)
userRouter.get("/calculateBill",isAuthenticated,CalculateBill)
userRouter.get("/userOrders",isAuthenticated,UserOrders)


module.exports=userRouter