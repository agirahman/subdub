import mongoose from "mongoose";

const userSchema =  new mongoose.model({
    name: {
        type: String,
        reqired: [true, "User name is reqired"],
        trim: true,
        minLength: 2,
        maxLength: 50
    },
    email: {
        type: String,
        reqired: [true, "User email is required"],
        unique: true,
        trim: true,
        lowercase: true,
        match: [/\S+@\S+\.\S+/, "Please fill a valid email address"]
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        minLength: 6,
    }
}, { Timestamp: true })

const User = mongoose.model("user", userSchema)

export default User