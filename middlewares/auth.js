import jwt from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config()
const auth = async (req, res, next) => {
    try {
        const token = req.header("Authorization").replace("Bearer ", "")
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "No token provided"
            })
        }
        //verify the token now
        const decode = jwt.verify(token, process.env.SECRET_KEY)
        req.user = decode
        next()
    }
    catch (err) {
        return res.status(401).json({
            success: false,
            message: err.message
        })
    }
}
export default auth