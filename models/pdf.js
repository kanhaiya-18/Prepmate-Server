import mongoose from "mongoose";
const pdfSchema = new mongoose.Schema({
    title: String,
    subject: String,
    url : {
        required: true,
        type: String
    },
    publicId: {
        required : true,
        type: String
    },
    uploadedBy:{
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref : "User"
    },
    summary : String,
    subject : String,
    extractedText: String,
    tags :[String]
},{timestamps : true})

const Pdf = mongoose.model("Pdf" , pdfSchema)
export default Pdf