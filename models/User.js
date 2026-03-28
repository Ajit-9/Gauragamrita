import mongoose from "mongoose";

const userSchema = mongoose.Schema({
    name: {type:String , required:true},
    email: {type:String , required:true},
    phone: String,
    password: {type:String , required:true},
} ,{timestamps: true});

export default mongoose.model("User" , userSchema);