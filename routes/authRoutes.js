import express from "express"
const router = express.Router()

import { login,signUp } from "../controllers/authController.js"

import auth from "../middlewares/auth.js"

router.post("/signup",signUp)
router.post("/login",login)

export default router;