import { json } from "stream/consumers";
import Pdf from "../models/pdf.js";
import ai from "../utils/geminiUtils.js";
let prompt = `You are an AI assistant that answers questions strictly based on the provided document content.
Rules:
1. The user will provide:
   -A question.
   - Already extracted text from one or more PDF documents.
2. Do not hallucinate or infer.`
export const genResponse = async (req, res) => {
    try {
        const userQuestion = req.body.question
        if (!userQuestion) {
            return res.status(400).json({ success: false, message: "ask question" })
        }
        //get the pdf
        const pdfId = req.params.id
        if (!pdfId) {
            return res.status(400).json({ success: false, message: "attach pdf" })
        }
        const pdf = await Pdf.findById(pdfId)
        const extractedText = pdf.extractedText
        prompt = `${prompt} Here is the question 
            ${userQuestion} ?
            Now the document content is here :-
            ${extractedText}`
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-lite",
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
                maxOutputTokens: 300
            }
        })
        if (!response) {
            return res.status(400).json({ success: false, message: "gemini didn't respond" })
        }
        const ans = response.candidates[0].content.parts[0].text
        res.status(200).json({
            success: true,
            message: "content generated successfully by gemini",
            ans
        })
    }
    catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
}
//controller for generate summary (there will be a separate button for this)
export const genSummary = async (req, res) => {
    try {
        const { id } = req.params
        if (!id) {
            return res.status(400).json({ success: false, message: "give id of the pdf" })
        }
        const pdf = await Pdf.findById(id)
        prompt = `${prompt}. Here is the Question: Generate the summary of the given text below :-
            ${pdf.extractedText}`
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-lite',
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
                maxOutputTokens: 300
            }
        })
        if (!response) {
            return res.status(400).json({ success: false, message: "gemini didn't respond" })
        }
        const ans = response.candidates[0].content.parts[0].text

        res.status(200).json({
            success: true,
            message: "summary generated successfully by gemini",
            ans
        })
    }
    catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
}


//controller to generate the questions to ask the user and then evaluate the answer
export const genQuiz = async (req, res) => {
    try {
        const { id } = req.params
        if (!id) {
            return res.status(400).json({ success: false, message: "give id of the pdf" })
        }
        const pdf = await Pdf.findById(id)
        let prompt = 
                `Using the following notes generate 10 MCQs.
                Return JSON only.
                {
                "questions":[
                    {
                    "question":"",
                    "options":["","","",""],
                    "correctAnswer":"",
                    "explanation" : ""
                    }
                ]
                }
                Notes:
                ${pdf.extractedText}`
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-lite',
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
                maxOutputTokens: 300
            }
        })
        if (!response) {
            return res.status(400).json({ success: false, message: "gemini didn't respond" })
        }
        let quizText = response.candidates[0].content.parts[0].text;
        // console.log(typeof(quizText))
        quizText = quizText
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();
        const quiz = JSON.parse(quizText)
        res.status(200).json({
            success: true,
            message: "Here are the questions",
            quiz
        })
    }
    catch (err) {
        res.status(500).json({
            success: false,
            message: err.message
        })
    }
}