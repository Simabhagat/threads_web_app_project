import express from 'express';
import dotenv from "dotenv";
import connectdb from "./db/connection.js"
import userRouter from './routes/users.js';

dotenv.config(); //loads env variables from .env to be used by code



const app = express() //app is an instance of express
const port = 3000

app.get('/', (req,res) => {
    res.send('Hello World!')
})

//use the userRouter handler or miniapp
app.use('/users', userRouter)

connectdb().then(() => {
    
app.listen(port, () => {
    console.log(`Server running on port ${port}`)
})
})