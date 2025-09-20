const Product = require("../models/productModel");

exports.addProduct = async (req,res)=>{
    try {
        const { productName,productPrice,productDescription,productquantity}= req.body;
      


        const productData ={
            productName,
            productDescription,
            productPrice,
            productquantity
        }
        if (!productName || !productDescription || !productPrice || !productquantity) {
             return res.status(400).json({
                success:false,
                message:"please fill the all the fields"
            })

        }

        const product = await Product.create(productData);

        if (!product) {
             return res.status(500).json({
                success:false,
                message:"please fill the all the fields"
            });
            
        }
          res.status(201).json({
            success:true,
            message:"product add successfully",
            product
        });
       
        
    } catch (error) {
        res.status(500).json({
            success:false,
            message:error.message
        });
        
    }

}

exports.updateProduct = async (req,res)=>{

    try {
        const {id} = req.params;

        const {productName,productPrice,productDescription,productquantity} = req.body;

        if (!productName || !productPrice || !productDescription || !productquantity) {
            return res.status(400).json({
                success: false,
                message: "product not found!",
            });
        }
        const product = await Product.findById(id);
        if(productName) product.productName = productName;
        if(productPrice) product.productPrice = productPrice;
        if(productDescription) product.productDescription = productDescription;
        if(productquantity) product.productquantity = productquantity;

        const updateProduct = await product.save();
        
    } catch (error) {
         res.status(500).json({
            success: false,
            message: error.message
        });
        
    }
    res.send("product updated successfully");
}

exports.deleteproduct = async (req, res) => {
    try {
      const {id} = req.params;
      const product = await Product.findByIdAndDelete(id);
      if(!product){
         return res.status(400).json({
                success: false,
                message: "product not found!",
            });
      }
       res.status(200).json({
            success: true,
            message: "product deleted successfully",
            product
        });    
    

        
    } catch (error) {
         res.status(500).json({
            success: false,
            message: error.message
        });
        
    }
   
}

