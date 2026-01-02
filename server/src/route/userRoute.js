import express from "express";
import { registerUser } from "../controllers/register.js";
import { verifyUser } from "../controllers/verify.js";
import { loginUser } from "../controllers/login.js";
export const userRouter = express.Router();

userRouter.post("/register", registerUser);
userRouter.post("/verify", verifyUser);
userRouter.post("/login", loginUser);


