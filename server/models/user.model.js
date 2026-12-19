const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name:{
    type:String,
    required:true
  },
  email:{
    type:String,
    unique:true,
    required:true
  },
  credits:{
    type:Number,
    default:50,
    min:0
  },
  isCreditAvailabe:{
    type:Boolean,
    default:true
  },
  notes:{
    type:[mongoose.Schema.Types.ObjectId],
    ref:"Notes",
    default:[]
  }
}, {timestamps:true});

const userModel = mongoose.model("UserModel", userSchema);
module.exports = userModel;