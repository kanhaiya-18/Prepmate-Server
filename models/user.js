import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
    name: {
        required : true,
        type : String
    },
    email:{
        required: true,
        type: String,
        unique: true
    },
    password:{
        required: true,
        type: String,
        minlength: [8,"Length of the password must be atleast 8"]
    },
},{
    timestamps : true
})
const User = mongoose.model("User", userSchema)
export default User
