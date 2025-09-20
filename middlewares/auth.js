const jwt = require("jsonwebtoken");


exports.userAuth = (req,res,next)=>{

    try {
    
        const token = req.headers['authorization'].split(' ')[1] 
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "token not found",
            });
            
        }
        const decode = jwt.verify(token, process.env.JWT_SECRET_KEY);
        req.userId = decode.userId;
        req.userRole = decode.userRole
        next(); 
    } catch (error) {
        res.status(404).json({
                success: false,
                message: error.message,
            });
        
    }
}

exports.userAuthorize = (userRoles) => {

    return (req,res,next)=>{

        if(!userRoles.includes(req.userRole)){
            return res.status(403).json({
                success:false,
                message:"Forbidden"
                
            });
        }
        next();
    }


}