import express from "express";
import "dotenv/config"
import cors from "cors"
import { connectDB } from "./config/db.js";
import router from "./routes/nota.routes.js";

const app = express()
const PORT = 3000

connectDB();
app.use(cors())
app.use(express.json())
app.use("/api/notas", router) 


app.listen(PORT, () => {
    console.log(`🚀 Servidor en http://localhost:${PORT}`)
});