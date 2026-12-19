const jwt = require('jsonwebtoken')


const getToken = async(userId)=>{
  try{
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not configured");
    }
    const token = jwt.sign({userId},process.env.JWT_SECRET, {expiresIn:"7d"} )
    return token;
  }
  catch(e){
    throw e;
  }
}

module.exports = getToken;