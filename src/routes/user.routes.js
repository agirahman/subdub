import { Router } from "express"

const userRouter = Router()

userRouter.get("/", (req, res) => res.send({title: "GET all users"}))
userRouter.get("/:id", (req, res) => res.send({title: "GET users by ID"}))
userRouter.post("/", (req, res) => res.send({title: "CREATE users"}))
userRouter.put("/:id", (req, res) => res.send({title: "UPDATE users by ID"}))
userRouter.delete("/:id", (req, res) => res.send({title: "DELETE users by ID"}))

export default userRouter