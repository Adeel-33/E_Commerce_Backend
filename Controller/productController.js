const Product=require("../Models/productModel")

const GetAllProducts=async(req,res)=>{
try {
    
    const allProducts=await Product.find().sort({createdAt:-1});
    if(!allProducts){
        return res.status(404).json({message:"Products not found"})
    }
    return res.status(200).json(allProducts)
} catch (error) {
    console.log("Server error"+error.message);
    return res.status(500).json(error)
}
}

const PopularProducts = async (req, res) => {
  try {
    const popularProducts = await Product.find().sort({ rating: -1 }).limit(6); 

    if (!popularProducts || popularProducts.length === 0) {
      return res.status(404).json({ message: "No popular products found" });
    }

    return res.status(200).json(popularProducts);
  } catch (error) {
    console.log("Server error: " + error.message);
    return res.status(500).json({ error: error.message });
  }
};

const LatestProducts = async (req, res) => {
  try {
    
    const latestProducts = await Product.find().sort({ createdAt: -1 }).limit(5);

    if (!latestProducts || latestProducts.length === 0) {
      return res.status(404).json({ message: "No latest products found" });
    }

    return res.status(200).json(latestProducts);
  } catch (error) {
    console.log("Server error: " + error.message);
    return res.status(500).json({ error: error.message });
  }
};

const AddReviewsMethod=async(req,res)=>{
   
  
  try {
        
        const productId=req.params.productId;
        const {comment,rating}=req.body;
        const userId=req.user.id;
                 
        const updateProduct=await Product.findById(productId)        
        
        updateProduct.reviews.push({
            rating:rating,
            comment:comment,
            user:userId    
            })

        await updateProduct.save()    
        
        
         
        const totalReviews=updateProduct.reviews.length
        let sum=0;
        updateProduct.reviews.forEach(rev=>(
            sum=sum+rev.rating
        ))
        const avgRating=totalReviews ?sum/totalReviews:0;
        updateProduct.rating=avgRating;
        await updateProduct.save()
        const updatedProduct=await Product.findById(productId)   
        return res.status(200).json(updatedProduct)

  } catch (error) {
    console.log("Server Error",error.message);
    return res.status(500).json({message:"Internal Server Error"})
  }
}

const ProductDetail=async(req,res)=>{
try {
    
    const productId=req.params.productId;
    
    const productDetails=await Product.findById(productId)
    
    if(!productDetails){
        return res.status(404).json({message:"Product not found"})
    }
    return res.status(200).json(productDetails)
} catch (error) {
    console.log("Server error"+error.message);
    return res.status(500).json(error)
}
}

const FilterProducts=async(req,res)=>{
  try {
    const {catagories,gender}=req.body
    
    let filterCriteria={};

    if(catagories && catagories.length>0){
      filterCriteria.productCatagory={$in:catagories}
    }

    if(gender && gender.length>0){
      filterCriteria.productGender={$in:gender}
    }

    
     const filteredProducts=await Product.find(filterCriteria);
    
     return res.status(200).json(filteredProducts)
    

  } catch (error) {
    console.log("Server Error",error.message)
    return res.status(500).json({ error: error.message });
  }
}

const LimitReviews=async(req,res)=>{
   try {
      const productId=req.params.productId;
      const {limit}=req.query;
      const products=await Product.findById(productId).populate('reviews.user','username')

      if(limit){
        const reviews=products.reviews.slice(0,limit)
        return res.status(200).json(reviews)
      }else{
          const reviews=products.reviews
          return res.status(200).json(reviews)
      }
      
   } catch (error) {
    console.log("Server Error",error.message)
    return res.status(500).json({message:"Internal Server errror"})
   }
}

exports.GetAllProducts=GetAllProducts
exports.ProductDetail=ProductDetail
exports.PopularProducts=PopularProducts
exports.LatestProducts=LatestProducts
exports.AddReviewsMethod=AddReviewsMethod
exports.FilterProducts=FilterProducts
exports.LimitReviews=LimitReviews

