import express from "express"
const router2 = express.Router()
import { uploadPdf,deletePdf,getFilesPerUser,getOnePdf,updatePdf,getText } from "../controllers/uploadController.js";
import { genResponse, genSummary,genQuiz } from "../controllers/genController.js";

import auth from "../middlewares/auth.js";
import upload from "../middlewares/multer.js";
router2.post("/upload/pdf",auth,upload.single("pdf"),uploadPdf)
router2.delete("/delete/pdf/:id",auth,deletePdf)
router2.get("/get/pdfs",auth,getFilesPerUser)
router2.get("/get/pdf/:id",auth,getOnePdf)
router2.patch("/update/pdf/:id",auth,updatePdf)
router2.get("/get/pdf-text/:id",auth,getText)
router2.post("/pdf/ask/:id",auth,genResponse)
router2.post("/pdf/summary/:id",auth,genSummary)
router2.post("/pdf/quiz/:id",auth,genQuiz)

export default router2
