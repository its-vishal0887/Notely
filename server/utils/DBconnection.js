const mongoose = require('mongoose');
const url = process.env.MONGO_URL;

const dbConnect =async ()=>{
  try{
    await mongoose.connect(process.env.MONGO_URL);
    console.log("DB Connected successfully");
  }catch(e){
    console.log("DB Error", e);
  }
}

module.exports = dbConnect;