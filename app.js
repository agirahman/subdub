import express from "express";
import { PORT, NODE_ENV } from "./config/env.js"

const app = express()

app.get("/", (req, res) => {
    res.send("Welcome to Subdub API")
})

app.listen(PORT, () => {
    console.log(`server is running on ${NODE_ENV} mode at https://localhost:${PORT}`)
}) 

export default app