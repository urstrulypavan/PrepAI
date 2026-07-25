import User from "../models/User.js";
import bcrypt from 'bcryptjs';
import jwt from "jsonwebtoken";

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const existingUser = await User.findOne({ email });

        if(!existingUser) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            })
        }

        const isMatch = await bcrypt.compare(password, existingUser.password);
        if(!isMatch) {
            return res.status(401).json({
                    success: false,
                    message: "Invalid email or password"
            })   
        } 

        const token = jwt.sign
        ({
            id: existingUser._id,
         }, 
            process.env.JWT_SECRET, 
            {expiresIn: "7d"}
        );

        return res.status(200).json({
            success: true,
            message: "Login successful",
            token: token,
            user: {
                id: existingUser._id,
                username: existingUser.username,
                email: existingUser.email,   
            },
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}

export default loginUser