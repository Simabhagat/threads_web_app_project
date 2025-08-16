import mongoose from "mongoose";

const { Schema } = mongoose;

// define a schema for user document

const userSchema = new Schema({
    name : String,
    password : String,
    gender : String,
    bio : String,
    email : String
});

//create a model from the schema object. A model is what we will use to perform CRUD to our mongoDB

const User = mongoose.model('User', userSchema);

export default User