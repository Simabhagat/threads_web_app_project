import mongoose from "mongoose";
import dotenv from "dotenv";

//load environmental variables
dotenv.config();
console.log("jhhh")
const connectionString = process.env.ATLAS_URI;
console.log(connectionString)
const isConnected = false;

const connectdb = () => {
    console.log("test");
    if (isConnected) {
        return mongoose.connection;
    }
    else {
        let conn =  mongoose.connect(connectionString).then(() => {
            console.log("connection successfull, ", mongoose.connection.name)
        }).catch((err) => {
            console.log("error connecting to mongodb", err);
        })
        
    console.log(conn)
    return conn;
    }


}

export default connectdb;