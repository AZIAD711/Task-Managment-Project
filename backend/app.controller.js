import express from "express"
import dotenv, { config } from "dotenv"
import { databaseConnection } from "./src/database/mongo.db.js"
export const app = () => {
    dotenv.config();
    databaseConnection()
    const router = express()
    router.use(express.json())
    // router.use("/auth", Limiter, userRouter)
    return router
}
export default app