const express = require('express');
const dns = require('dns');
const dbConnect = require('./utils/DBconnection.js');
dns.setServers(["1.1.1.1", "8.8.8.8"]);
require('dotenv').config();
const PORT = process.env.PORT || 8000

const app = express();

app.get('/', (req, res)=>{
  res.json({message:"Notely AI Backend Runnig"})
})

app.listen(PORT, ()=>{
  console.log(`Server is running on ${PORT}`);
  dbConnect();
})