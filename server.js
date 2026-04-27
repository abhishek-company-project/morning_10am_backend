import express from 'express';
import authRouter from './routes/auth.route.js'
import uploadRouter from './routes/upload.route.js'
import { connectDb } from './config/db.js';
import dotenv from 'dotenv'
import cors from 'cors'
dotenv.config();

const app = express();

app.use(express.json())
// app.js
app.use('/uploads', express.static('uploads'));

app.use(cors({
    origin: "http://localhost:5173"
}));

connectDb()

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.get("/", (req, res) => {
    res.send("hii,welcome to my server ")
})

app.use("/api/v1/auth", authRouter)
app.use("/api/v1/upload", uploadRouter)


app.listen(3000, function () {
    console.log("server is running port 3000");
})
