const express = require ("express");
const {addProduct,updateProduct, deleteproduct} = require ("../controllers/productControler");
const { userAuth, userAuthorize } = require("../middlewares/auth");
const router = express.Router();



router.route("/product/add").post(userAuth,userAuthorize(['admin']),addProduct);
router.route("/product/:id").put(updateProduct).delete(deleteproduct);





module.exports = router;