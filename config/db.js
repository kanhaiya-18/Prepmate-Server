import mongoose from "mongoose"

const connectDB = async(req,res) => {
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("connected to mongodb successfully")
    }
    catch(err){
        console.log("couldn't connect to mongodb")
        console.log(err)
        process.exit(1)
    }
}

export default connectDB