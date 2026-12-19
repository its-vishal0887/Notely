const mongoose = require('mongoose');

const dbConnect =async ()=>{
  try{
    if (!process.env.MONGO_URL) {
      throw new Error("MONGO_URL is not configured");
    }
    await mongoose.connect(process.env.MONGO_URL);
    console.log("DB Connected successfully");
  }catch(e){
    console.error("DB Error:", e.message);
    throw e;
  }
}

module.exports = dbConnect;