const User=require("../Models/userModel")
const bcrypt=require("bcryptjs")
const {validationResult}=require("express-validator")
const jwt=require("jsonwebtoken")

const SignUp=async(req,res)=>{

    try {
        
     let errors=validationResult(req);
     
    if(!errors.isEmpty()){
        errors=errors.mapped();
        return res.status(400).json({errors})
    }
        

        const {username,email,password,adress}=req.body;
        const emailExist=await User.findOne({email});

        if(emailExist){
            return res.status(409).json({message:"Email already exist"})
        }

        const newUser=new User({
            username,
            password,
            email,
            adress
        })
        await newUser.save();
        return res.status(201).json({message:"SignUp Successfull!"})
    } catch (error) {
        console.log("Server Error"+error)
      return res.status(500).json(error)  
    }
}

const Login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

      const token=jwt.sign({id:user._id,role:user.role},process.env.JWT_SECRET_KEY,{expiresIn:"1d"})
      return res.status(200).json({ message: "Login Successful" ,token,role:user.role});
  

  } catch (error) {
    return res.status(500).json(error);
  }
};

const isAuthenticated = (req, res, next) => {
  try {
      const authHeaders=req.headers.authorization;
      if(!authHeaders){
        return res.status(401).json({message:"Unauthorized Access"})
      }

      const token=authHeaders.split(" ")[1];
      
      if(!token){
        return res.status(401).json({message:"Unauthorized Access"})
      }

      const decoded=jwt.verify(token,process.env.JWT_SECRET_KEY)
      req.user=decoded;
      next();
  } catch (error) {
    console.error("Server Error:", error.message);
    return res.status(500).json(error);
  }
};

const isAdmin=(req,res,next)=>{
    try {
    
        const authHeaders=req.headers.authorization;
        if(!authHeaders){
         return res.status(401).json({message:"Unauthorized Access"})
        }

        const token=authHeaders.split(" ")[1];
      
        if(!token){
         return res.status(401).json({message:"Unauthorized Access"})
        }

        const decoded=jwt.verify(token,process.env.JWT_SECRET_KEY)
        const role=decoded.role;
        if(role!=="admin"){
          return res.status(403).json({message:"Access denied, Admins only"});
        }
        next();

    } catch (error) {
        
    console.error("Server Error:", error.message);
    return res.status(500).json(error);
    }
}

const CheckLogin = async (req, res) => {
  try {
    const authHeaders = req.headers.authorization;


    if (!authHeaders) {
      return res.status(200).json({ isLoggedIn: false, role: false });
    }

    const token = authHeaders.split(" ")[1];
    if (!token) {
      return res.status(200).json({ isLoggedIn: false, role: false });
    }


    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    } catch (err) {
  
      return res.status(200).json({ isLoggedIn: false, role: false });
    }


    const role = decoded.role;
    if (role !== "admin") {
      return res.status(200).json({ isLoggedIn: true, role: false });
    }

  
    return res.status(200).json({ isLoggedIn: true, role: true });

  } catch (error) {
    console.error("Server Error:", error.message);
    return res.status(500).json({ message: "Server Error" });
  }
};


exports.SignUp=SignUp;
exports.Login=Login
exports.isAuthenticated=isAuthenticated
exports.isAdmin=isAdmin
exports.CheckLogin=CheckLogin