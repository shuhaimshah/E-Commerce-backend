const express = require("express");
const {userRegister,userLogin} = require("../controllers/userController");
const router = express.Router();


router.route("/user/register").post(userRegister);
router.route("/users/login").post(userLogin);








module.exports = router;