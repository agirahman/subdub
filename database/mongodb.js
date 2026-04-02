import mongoose from "mongoose"
import { MONGO_DB_URI, NODE_ENV } from "../config/env.js"

if(!MONGO_DB_URI) {
    throw new Error("Please define MONGO_DB_URI environtment variabel inside .env.<develeopment/production>.local")
}

const connectDb = async () => {
    try {
        await mongoose.connect(MONGO_DB_URI)

        console.log(`Successfuly connect to Database in ${NODE_ENV} mode`)
    } catch (error) {
        console.error(`Error to connect database, ${error}`)
        process.exit(1)
    }
}

export default connectDb