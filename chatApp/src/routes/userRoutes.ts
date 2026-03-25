import express from "express"
import { getUserRegisteredDetails, loginController, registerController } from "../controller/userController.js";
import { authenticate } from "../middleware/registerMiddleware.js";

const router = express.Router();


router.post("/register",registerController)
router.post("/login",loginController)
router.get("/users", authenticate, getUserRegisteredDetails)

export default router

