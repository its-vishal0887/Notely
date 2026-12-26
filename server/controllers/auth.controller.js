const userModel = require("../models/user.model.js");
const getToken = require("../utils/token");

const getCookieOptions = (req) => {
  const isHttps = req.secure || req.headers["x-forwarded-proto"] === "https";
  return {
    httpOnly: true,
    secure: isHttps,
    sameSite: isHttps ? "none" : "lax",
  };
};

module.exports.googleAuth = async(req, res)=>{
  try{
    const {name, email} = req.body;
    if (!name || !email) {
      return res.status(400).json({message:"Name and email are required"});
    }
    let user = await userModel.findOne({email});
    if(!user){
      user = await userModel.create({
        name, email
      })
    }
    let token = await getToken(user._id);
    res.cookie("token", token, {
      ...getCookieOptions(req),
      maxAge: 7 * 24 * 60 * 60 * 1000
    })
    return res.status(200).json(user)
  }catch(e){
    return res.status(500).json({message:`googleSignup Error ${e}`});
  }
}

module.exports.logOut = async(req, res)=>{
  try{
    res.clearCookie('token', getCookieOptions(req));
    return res.status(200).json({message:"Logout Successfully"})
  }catch(e){
    return res.status(500).json({message:`Logout Error ${e}`})
  } 
}