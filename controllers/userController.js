const User = require("../models/userModel");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const fs = require("fs");
const crypto = require("crypto");
const nodemailer = require ("nodemailer");  



const JSON_SECRET_KEY = process.env.JWT_SECRET_KEY;

exports.userRegister = async (req, res) => {

    console.log("req.body------------>", req.body);


    try {
        const { fullName, email, password } = req.body;

        if (!fullName || !email || !password) {

            return res.status(400).json({
                success: false,
                message: "please fill the all the fields",
            })

        }

        const user = await User.create(
            {
                fullName,
                email,
                password,
            
            }
        );

        res.status(201).json({
            success: true,
            message: "User registered successfully",
            user
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })

    }




}

exports.userLogin = async (req,res)=>{

    try {
        const {email , password}= req.body;
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "please enter email and password",
            });
        }
        const user = await User.findOne({email:email}).select('+password');
        if (!user) {
             res.status(401).json({
            success: false,
            message: "Invalid credentials",
        });    
        }
        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if (!isPasswordMatch) {
             res.status(401).json({
            success: false,
            message: "Invalid credentials",
        });    

       }
       const option = {
        userId:user._id,
        userRole:user.role,
        
       }
       const token = jwt.sign(option,process.env.JWT_SECRET_KEY,{expiresIn:process.env.JWT_EXP_TIME});
    
       
         res.status(200).cookie("token",token).json({
            success: true,
            message: "Logged successfully",
            user,
            token:token,
        });    
       
        
    } catch (error) {
         res.status(500).json({
            success: false,
            message: error.message
        });
        
    }
}

