import express from "express"
import connectDB from "./config/db.js"
import cors from "cors"
import dotenv from "dotenv"

dotenv.config()
connectDB()
const app = express()
app.use(cors())
app.use(express.json())
app.get("/",(req,res) => {
    res.send("hello jii")
})
//import the routes
import router from "./routes/authRoutes.js"
import router2 from "./routes/pdfRoutes.js"
app.use("/",router)
app.use("/",router2)
const PORT = 3000
app.listen(PORT, ()=>{
    console.log(`app is running on port ${PORT}`)
})