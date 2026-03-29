import { Router } from "express"

const subscriptionRouter = Router()

subscriptionRouter.get("/", (req, res) => res.send({ title: "GET all subscriptio" }))
subscriptionRouter.get("/:id", (req, res) => res.send({ title: "GET user subscription by ID" }))
subscriptionRouter.post("/", (req, res) => res.send({ titile: "CREATE subscription user" }))
subscriptionRouter.put("/:id", (req, res) => res.send({ titile: "UPDATE subscription user" }))
subscriptionRouter.delete("/:id", (req, res) => res.send({ titile: "DELETE subscription user" }))
subscriptionRouter.get("/user/:id", (req, res) => res.send({ title: "GET all user subscription" }))
subscriptionRouter.put("/:id/cancel", (req, res) => res.send({ title: "CANCEL subscription user" }))
subscriptionRouter.get("/upcoming-renewals", (req, res) => res.send({ title: "GET upcoming renewals" }))
 
export default subscriptionRouter