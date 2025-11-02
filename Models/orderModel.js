const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  // Reference to the user who placed the order
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  // Basic user details (snapshot at the time of order)
  username: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,

  },
  phoneNo: {
    type: String,
    required: true
  },
  address: {
    type: String,
    required: true
  },

  // All products from the user's cart at checkout
  products: [
    {
      // Optional reference (for internal tracking)
      productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product"
      },

      // Snapshot details (so the order stays unchanged even if product deleted)
      productName: {
        type: String,
        required: true
      },
      productPrice: {
        type: Number,
        required: true
      },
      productImg: {
        type: String,
        required: true
      },
    
    }
  ],

 
  status: {
    type: String,
    enum: ["Pending", "Shipped", "Delivered", "Cancelled"],
    default: "Pending"
  },
  totalPrice:{
    type:Number,
    required:true
  }
},{ timestamps: true } );

// Create model
const Order = mongoose.model("Order", orderSchema);
module.exports = Order;
