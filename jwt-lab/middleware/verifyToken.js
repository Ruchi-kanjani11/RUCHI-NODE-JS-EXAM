const verifyToken= (req, res, next) => {
    try{
        const Bearer=req.headers.authorization;
        if(!Bearer || !Bearer.startsWith("Bearer ")){
            return res.status(400).json({message:"Unauthorized Access"});
        }

        const token=Bearer.split(" ")[1];
        const decode=jwt.verify(token, process.env.JWT_SECRET);
        req.user=decode;
        next();
    }
    catch(error){
        if(error.name==="TokenExpiredError"){
            return res.status(401).json({message:"Token Expired!!"});
        }
        return res.status(500).json({message:"Something Went Wrong!!"});
    }
}