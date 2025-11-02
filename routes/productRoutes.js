const express=require('express');
const productRoutes=express.Router();

const {isAuthenticated}=require("../Controller/authController")
const {GetAllProducts,AddReviewsMethod,ProductDetail, LatestProducts, PopularProducts, FilterProducts,LimitReviews}=require("../Controller/productController")

productRoutes.get("/allProducts",GetAllProducts)
productRoutes.get("/productDetail/:productId",isAuthenticated,ProductDetail)
productRoutes.post("/addReviews/:productId",isAuthenticated,AddReviewsMethod)
productRoutes.get("/latestProducts",LatestProducts)
productRoutes.get("/popularProducts",PopularProducts)
productRoutes.post("/filterProducts",FilterProducts)
productRoutes.get("/reviews/:productId",LimitReviews)
module.exports=productRoutes
