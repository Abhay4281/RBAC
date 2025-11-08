const jwt = require("jsonwebtoken");

const verifyToken =(req,res,next)=>{
    let token;
    let authHeaders= req.headers.Authorization ||req.headers.authorization;
    
    if(authHeaders && authHeaders.startsWith("Bearer")){
        token = authHeaders.split(" ")[1];

        if(!token){
            return res
            .status(401)
            .json({message: "No Token, Authorization denied"});
        }

        try {
            const decode = jwt.verify(token,process.env.JWT_SECRET);
            console.log("The decoded user is:",req.user);
            next()
        } catch (error) {
            res.status(400).json({message:"token is not valid"});
        }
    }else{
        return res
            .status(401)
            .json({message: "No Token, Authorization denied"});
    }
};

module.exports=verifyToken;