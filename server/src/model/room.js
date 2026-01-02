import mongoose from "mongoose";

const roomSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    location: { type: String, required: true },
    pricePerNight: { type: Number, required: true },
    host: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    isBooked: { type: Boolean, default: false },
    bookedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
    bookedFrom: { type: Date, default: null },
    bookedTo: { type: Date, default: null }
  },
  { timestamps: true }
);

const Room = mongoose.model("Room", roomSchema);
export default Room;
