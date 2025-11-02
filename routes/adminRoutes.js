const express=require("express");
const adminRoutes=express.Router();

const {CreateProduct, DeleteProduct,AllProducts,AllOrders,UpdateStatus}=require("../Controller/adminController");
const {upload}=require("../Controller/Multer");
const {ProductValidator}=require("../Controller/Validation")
const {isAuthenticated,isAdmin}=require("../Controller/authController")

adminRoutes.post("/createProduct",isAuthenticated,isAdmin,upload.single("productImg"),ProductValidator,CreateProduct)
adminRoutes.delete("/deleteProduct/:productId",isAuthenticated,isAdmin,DeleteProduct)
adminRoutes.get("/allProducts",isAuthenticated,isAdmin,AllProducts)
adminRoutes.get("/allOrders",isAuthenticated,isAdmin,AllOrders)
adminRoutes.post("/updateStatus/:orderId",isAuthenticated,isAdmin,UpdateStatus)
module.exports=adminRoutes;