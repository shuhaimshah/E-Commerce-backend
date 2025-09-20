const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    productName:{
        type:String,
        required:[true, "please enter productName"],
    },
    productPrice:{
        type:Number,
        require:[true, "please enter Product price "],
    },
    productDescription:{
        type:String,
        require:[true, "please enter product description"],

    },
    productquantity:{
       type:String,
       require:[true, "please enter quantity"]

    },

   
});

 const Product = mongoose.model("Product", productSchema);
 module.exports = Product;
