import express from "express";
import { protect, isHost } from "../middlewares/auth.middleware.js";
import { addRoom, bookRoom, getAvailableRooms } from "../controllers/roomController.js";

const roomRouter = express.Router();

// Host adds room
roomRouter.post("/add", protect, isHost, addRoom);

// Customer books room
roomRouter.post("/book", protect, bookRoom);
roomRouter.get("/available", getAvailableRooms);

export default roomRouter;
