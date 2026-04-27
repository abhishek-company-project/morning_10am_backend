import express from "express";
import { completeProfile, DeleteUserById, GetAllUser, GetUserById, Login, sendOtp, Signup, UpdateUserById, verifyOtp } from "../controllers/auth.controller.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import { authorizeRoles } from "../middlewares/authorizeMiddleware.js";


const router=express.Router();

router.post("/signup",Signup);
router.post("/login",Login);
router.post("/send-otp",sendOtp);
router.post("/verify-otp",verifyOtp);
router.get("/getAllUser",authMiddleware,authorizeRoles('admin'),GetAllUser)
router.get("/getUserById",authMiddleware,GetUserById)
router.delete("/deleteUserById/:id",authMiddleware,DeleteUserById)
router.patch("/updateUserById/:id",authMiddleware,UpdateUserById)

// Complete Profile Route
router.put("/complete-profile",authMiddleware,completeProfile);

export default router;