import cloudinary from "../config/cloudinary.js";

const uploadToCloudinary = async (filePath) => {

    const result = await cloudinary.uploader.upload(
        filePath,
        {
            resource_type: "raw",
            folder: "pdfs"
        }
    );

    return result;
};

export default uploadToCloudinary;