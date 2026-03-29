import { Router } from "express"
import authRouter from "./auth.routes.js"
import userRouter from "./user.routes.js"
import subscriptionRouter from "./subscription.routes.js"

const router = Router()

router.use("/auth", authRouter)
router.use("/users", userRouter)
router.use("/subscriptions", subscriptionRouter)

export default router