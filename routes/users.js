import express from "express"
import User from "../db/schemas/userSchema.js";

const userRouter = express.Router();
//express dont automatically pass json so we will use express.json() to parse json object
userRouter.use(express.json());

userRouter.get('/get', (req, res) => {
    res.send("handles get request")
})

userRouter.patch('/patch', (req,res) => {
    res.send("handles update request")
})

userRouter.post("/post", async (req, res) => {
    const user = {...req.body};
    await User.create(user)
    res.json(user);
})

userRouter.delete("/delete", (req, res) => {
    res.send("handles delete request")
})

export default userRouter