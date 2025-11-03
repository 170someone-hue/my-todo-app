import express, { json } from "express";
import dotenv from "dotenv";
import { connectDB } from "./db/index.js";
import todoRoutes from './routes/todo.ts'
import cors from 'cors'

dotenv.config({
  path: ".env",
});

const app = express();

app.use(cors({//production of copyRight
   origin: process.env.CLIENT_URL
}))
app.use(json());

app.use(todoRoutes);

const PORT = process.env.PORT || "4000";

app.listen(PORT, () => {
  connectDB();
  console.log("✅ Server is running at Port: " + PORT);
});
