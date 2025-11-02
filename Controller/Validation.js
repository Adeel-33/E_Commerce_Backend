const {body}=require("express-validator");

const SignUpValidator=[
    body("username")
    .notEmpty()
    .withMessage("UserName required"),
    body("password")
    .notEmpty()
    .withMessage("Password Required")
    .isLength({min:4})
    .withMessage("Password should be at least 4 characters"),
    body("email")
    .notEmpty()
    .withMessage("Email required")
    .isEmail()
    .withMessage("invalid email format"),
    body("adress")
    .notEmpty()
    .withMessage("adress required")
]

const ProductValidator=[
    body("productName")
    .notEmpty()
    .withMessage("product name is required"),

    body("productPrice")
    .notEmpty()
    .withMessage("product price is required"),
    
    body("productCatagory")
    .notEmpty()
    .withMessage("product catagory is required"),
    
    body("productGender")
    .notEmpty()
    .withMessage("product gender is required"),
    
    body("productDescription")
    .notEmpty()
    .withMessage("product description is required"),
    
];


const OrderValidator=[
    body("username")
    .notEmpty()
    .withMessage("username required"),

    body("email")
    .notEmpty()
    .withMessage("email required")
    .isEmail()
    .withMessage("Invalid email format"),

    body("phoneNo")
    .notEmpty()
    .withMessage("phoneNo required")
    .isLength({min:11,max:11})
    .withMessage("Invalid phone number")
    ,

    body("address")
    .notEmpty()
    .withMessage("address required")
]


exports.SignUpValidator=SignUpValidator
exports.ProductValidator=ProductValidator
exports.OrderValidator=OrderValidator