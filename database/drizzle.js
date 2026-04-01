import { drizzle } from "drizzle-orm/neon-http"
import { neon } from "@neondatabase/serverless"
import { DB_URI, NODE_ENV } from "../config/env.js"

if(!DB_URI) {
    throw new Error("DB_URI is not defined in .env file")
}

const connectToDataBase = async () => {
    try {
        const sql = await neon(DB_URI)
        const db = drizzle({ client: sql })
        console.log(`Database connected successfully in ${NODE_ENV} mode`)
        return db
    } catch (error) {
        console.error(`Error while connecting to database: ${error}`)
    }
}

export default connectToDataBase