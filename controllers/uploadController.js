import Pdf from "../models/pdf.js";
import { extractPdfText } from "../utils/pdfExtracter.js";
import { deleteFromCloudinary } from "../utils/deleteCloudinary.js";
import uploadToCloudinary from "../utils/uploadCloundinary.js";

export const uploadPdf = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: "upload a file" })
        }
        const response = await uploadToCloudinary(req.file.path)
        const extractText = await extractPdfText(req.file.path)
        // console.log(extractText)
        //make the pdf
        const tags = req.body.tags?.split(",").map(tag => tag.trim())
        const pdfCreation = await Pdf.create({
            title: req.body.title,
            url: response.secure_url,
            uploadedBy: req.user.id,
            publicId: response.public_id,
            tags: tags,
            extractedText: extractText
        })
        res.status(201).json({
            success: true,
            message: "file uploaded successfully",
            pdfCreation
        })
    }
    catch (err) {
        // console.log("couldnt uplaod the pdf")
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
}
//controller to get the text of pdf
export const getText = async (req, res) => {
    try {
        const { id } = req.params

        if (!id) {
            return res.status(400).json({
                success: false,
                message: "couldn't get the id of pdf"
            })
        }
        const pdf = await Pdf.findOne({_id: id})
        if (!pdf) {
            return res.status(400).json({
                success: false,
                message: "couldn't get the pdf"
            })
        }
        const extractedText = pdf.extractedText
        
        res.status(200).json({
            success: true,
            message : "take the data",
            extractedText
        })
    }
    catch (err) 
    {
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
}
//delete the pdfs
export const deletePdf = async (req, res) => {
    try {
        const { id } = req.params
        if (!id) {
            return res.status(400).json({
                success: false,
                message: "please enter the id of the pdf to delete"
            })
        }


        const deletingpdf = await Pdf.findByIdAndDelete({ _id: id })
        if (!deletingpdf) {
            return res.status(400).json({
                success: false,
                message: "pdf is not deleted"
            })
        }
        const deleteInCloudinary = await deleteFromCloudinary(deletingpdf.publicId)
        if (!deleteInCloudinary) {
            return res.status(400).json({
                success: false,
                message: "couldn't delete from cloudinary"
            })
        }
        res.status(200).json({
            success: true,
            message: "pdf deleted successfully",
            deletingpdf
        })
    }
    catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
}
//get all the files of the user
export const getFilesPerUser = async (req, res) => {
    try {
        const userId = req.user.id
        if (!userId) {
            return res.status(400).json({
                success: false,
                message: "couldnt get userId"
            })
        }
        //get all the files
        const files = await Pdf.find({ uploadedBy: userId })
        if (!files) {
            return res.status(400).json({
                success: false,
                message: "couldnt get files"
            })
        }
        res.status(200).json({
            success: true,
            message: "successfully retrived all the files",
            files
        })

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
}

//get one pdf by its id
export const getOnePdf = async (req, res) => {
    try {
        const userId = req.user.id
        if (!userId) {
            return res.status(400).json({
                success: false,
                message: "couldnt get userId"
            })
        }
        const pdfId = req.params.id
        if (!pdfId) {
            return res.status(400).json({
                success: false,
                message: "couldnt get pdfId"
            })
        }
        const getPdf = await Pdf.findOne({ _id: pdfId })
        if (!getPdf) {
            return res.status(400).json({
                success: false,
                message: "couldnt get the file"
            })
        }
        res.status(200).json({
            success: true,
            message: "successfully retrived the file",
            getPdf
        })

    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
}

//update things like title, subject , tags or bhi kuch hoga to
export const updatePdf = async (req, res) => {
    try {
        const { id } = req.params
        if (!id) {
            return res.status(400).json({
                success: false,
                message: "couldnt get file Id"
            })
        }
        //get the details of the pdf
        // const pdf = await Pdf.findOne({_id:id})
        //jo bhi user update krna chahta hai
        const { title, tags, subject } = req.body
        //ab db me update kr de
        const updateInfo = {}
        if (title)
            updateInfo.title = title
        if (tags)
            updateInfo.tags = tags
        if (subject)
            updateInfo.subject = subject
        const updatedInfo = await Pdf.findByIdAndUpdate({ _id: id, uploadedBy: req.user.id }, updateInfo, { returnDocument: "after", runValidators: true })
        res.status(200).json({
            success: true,
            message: "successfully updated the file",
            updatedInfo
        })
    }
    catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
}
