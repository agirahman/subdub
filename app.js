import express from "express";
import { PORT, NODE_ENV } from "./config/env.js"
import apiRoutes from "./src/routes/index.js"
import connectDb from "./database/mongodb.js";

const app = express()

app.use("/api/v1", apiRoutes)

app.get("/", (req, res) => {
    res.send("Welcome to Subdub API")
})

app.listen(PORT, async () => {
    console.log(`server is running on ${NODE_ENV} mode at http://localhost:${PORT}`)

    await connectDb()
}) 

export default app