import express from "express"
import signUpUser from "../controllers/signupController.js";
import loginUser from "../controllers/loginController.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/signup", signUpUser);
router.post("/login", loginUser);

export default router;