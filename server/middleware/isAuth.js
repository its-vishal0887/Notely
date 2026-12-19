const jwt = require('jsonwebtoken')
const isAuth = async (req, res, next)=>{
  try{
    let {token} = req.cookies
    if(!token) {
      return res.status(400).json({message:"Token is not found"});
    }
    let verifyToken = jwt.verify(token, process.env.JWT_SECRET);
    if(!verifyToken){
      return res.status(400).json({message:"user doesn't have valid token "})
    }
    req.userId = verifyToken.userId
    next()
  }catch(e){
    return res.status(500).json({message:`is auth error ${e}`});
  }
}

module.exports = isAuth;