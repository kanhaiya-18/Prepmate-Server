import User from "../models/user.js";
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
const login = async(req,res) =>{
    try{
        const {email,password} = req.body
        if(!email || !password){
            return res.status(400).json({
                succcess: false,
                message: "enter email or password"
            })
        }
        //find the email if it exist in the db or not
        const userExist = await User.findOne({email})
        if(!userExist)
        {
            return res.status(400).json({
                succcess: false,
                message: "the user doesn't exists"
            })
        }
        //check the password now
        const isMatch = await bcrypt.compare(password, userExist.password)
        if(!isMatch){
            return res.status(401).json({
                succcess: false,
                message: "the password is invalid"
            })
        }
        //jwt token creation 
        //payload me id dal de
        const payload = {
            id : userExist._id
        }
        const token = jwt.sign(payload,process.env.SECRET_KEY,{expiresIn: "60min"})
        userExist.password = undefined
        res.status(200).json({
            success: true,
            message: "logged in successfully",
            token,
            user: userExist
        })
    }
    catch(err)
    {
        res.status(500).json({
            succcess: false,
            message: err.message,
        })
    }
}
const signUp = async(req,res) =>{
    try{
        const {name, email,password} = req.body
        if(!name || !email || !password){
            return res.status(400).json({
                succcess: false,
                message: "enter all the details"
            })
        }
        //check if the user already exists
        const userExist = await User.findOne({email})
        if(userExist)
        {
            return res.status(400).json({
                succcess: false,
                message: "user already exists"
            })
        }
        //hash the password
        const hashPass = await bcrypt.hash(password,10)
        //create the user in db
        const newUser = await User.create({name:name,email:email,password: hashPass})
        //create the token
        const payload = {
            id : newUser._id
        }
        const token = jwt.sign(payload,process.env.SECRET_KEY,{expiresIn: "60min"})
        newUser.password  = undefined
        res.status(201).json({
            success:true,
            message:"sign up successfully",
            token,newUser
        })
    }
    catch(err)
    {
        console.log("couldn't signup")
        res.status(500).json({
            succcess:false,
            message:err.message,
        })
    }
}
export {login,signUp}