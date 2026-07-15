const verifyUser=async (req, res, next) => {
    const { id } = req.params;
    if(req.user.id!==id){
        return res.status(401).json({message:"Unauthorized Access"});
    }
    next();
}