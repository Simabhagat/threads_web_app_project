import express from 'express';
import dotenv from "dotenv";
import db from "./db/connection.js"

dotenv.config(); //loads env variables from .env to be used by code

const app = express() //app is an instance of express
const port = 3000

app.get('/home', (req,res) => {
    res.send('Hello World!')
})

app.listen(port, () => {
    console.log(`Server running on port ${port}`)
})