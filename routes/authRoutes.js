const express=require('express');
const { SignUp, Login,CheckLogin } = require('../Controller/authController');
const authRouter=express.Router();
const {SignUpValidator}=require("../Controller/Validation")

authRouter.post("/signUp",SignUpValidator,SignUp);
authRouter.post("/login",Login)
authRouter.get("/checkLogin",CheckLogin)
module.exports=authRouter