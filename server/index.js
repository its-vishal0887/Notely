const express = require('express');
// const PORT = 
// const port = 3000
require('dotenv').config();
const PORT = process.env.PORT || 8000

const app = express();

app.get('/', (req, res)=>{
  res.json({message:"Notely AI Backend Runnig"})
})

app.listen(PORT, ()=>{
  console.log(`Server is running on ${PORT}`);
})