const express = require('express');
const dns = require('dns');
require('dotenv').config();
const dbConnect = require('./utils/DBconnection.js');
const authRouter = require('./routes/auth.routes.js');
dns.setServers(["1.1.1.1", "8.8.8.8"]);
const PORT = process.env.PORT || 3000
const cookieParser = require('cookie-parser');
const cors = require("cors");
const userRouter = require('./routes/user.route.js');
const notesRouter = require('./routes/generate.route.js');
const paymentRouter = require('./routes/payment.routes.js');

const app = express();
app.set("trust proxy", 1);

const allowedOrigins = [
  process.env.CLIENT_URL,
  "http://localhost:5173",
  "http://127.0.0.1:5173",
]
  .filter(Boolean)
  .map((origin) => origin.trim().replace(/\/+$/, ""));

app.use(cors({
  origin: allowedOrigins,
  credentials: true,
}));

// app.use(express.json());
app.use(express.json());
app.use(cookieParser());

app.get('/', (req, res)=>{
  res.json({message:"Notely AI Backend Runnig"})
})

app.use("/api/auth", authRouter);
app.use('/api/user', userRouter);
app.use('/api/notes', notesRouter);
app.use('/api', paymentRouter);

const startServer = async () => {
  try {
    await dbConnect();
    app.listen(PORT, ()=>{
      console.log(`Server is running on ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exitCode = 1;
  }
};

startServer();
