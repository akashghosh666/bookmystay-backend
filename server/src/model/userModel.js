import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    isHost: { type: Boolean, default: false },
    isVerified: { type: Boolean, default: false },
    verifyCode: { type: Number } // store 6-digit code
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);
export default User;
