import express from "express"
import dotenv, { config } from "dotenv"
import { databaseConnection } from "./src/database/mongo.db.js"
import userRouter from "./src/module/auth/auth.routing.js"
import { redisConnection } from "./src/database/redis.db.js"
export const app = () => {
    const PORT = process.env.SERVER_PORT
    dotenv.config();
    databaseConnection()
    redisConnection()
    const router = express()
    router.use(express.json())
    router.use("/auth", userRouter)
    return router
}
export default app