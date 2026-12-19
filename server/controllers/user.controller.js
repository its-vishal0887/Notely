const userModel = require("../models/user.model");

const getCurrentUser = async (req, res)=>{
  try{
    const userId = req.userId
    const user = await userModel.findById(userId);
    if(!user){
      return res.status(404).json({
        message:"Current User is not found"
      })
    }
    return res.status(200).json({user})
  }catch(e){
    return res.status(500).json({
      message:`get current user ${e}`
    })
  }
}

module.exports = getCurrentUser;