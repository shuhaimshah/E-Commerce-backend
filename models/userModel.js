const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");



const userSchema = new mongoose.Schema({
    fullName:{
        type:String,
        required:[true , "please enter fullname"],
        minlength:[3, "full name should be contain min 3 character"],
        maxlength:[20, "fullname shouldn't exact 20 character "]
    },
    email:{
        type:String,
        required:[true, "please enter email"],
        unique:[true, "Email already registered"]

    },
    password:{
        type:String,
        required:[true ,"please enter password"],
        minlength:[3, "password should contain min 6 character"],
        select:false
    },
    status:{
        type:Boolean,
        default:true
    },
    role:{
        type:String,
        enum:['admin','user'],
        default:'user'
    }


}); 
userSchema.pre("save", async function (next){
    if(!this.isModified('password')) return next();
    this.password = await bcrypt.hash(this.password, 10);
    next();
});

const User = mongoose.model('User',userSchema);

module.exports = User;