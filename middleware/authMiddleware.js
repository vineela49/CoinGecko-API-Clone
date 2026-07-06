const jwt = require("jsonwebtoken");
const auth = (req,res,next)=>{
    try{
        const token = req.header("Authorization");
        if(!token){
            res.status(401).json({
                message:"Access Denied. No token provided"
            });

        }
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        req.user=decoded;
        next();
    }catch(error){
        res.status(401).json({
            messgae:"Invalid token"
        });
    }
}
module.exports = auth;