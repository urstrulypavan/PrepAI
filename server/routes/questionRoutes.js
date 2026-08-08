import express from "express";

import authMiddleware from "../middleware/authMiddleware.js";
import { moreQuestions } from "../controllers/moreQuestionsController.js";


const router = express.Router();


router.post(
    "/more",
    authMiddleware,
    moreQuestions
);


export default router;