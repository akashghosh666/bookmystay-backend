import bcrypt from "bcrypt";
import User from "../model/userModel.js";

export const registerUser = async (req, res) => {
  try {
    const { name, email, password, isHost } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({ message: "All fields required" });

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    // generate 6-digit code
    const verifyCode = Math.floor(100000 + Math.random() * 900000);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      isHost: isHost || false,
      verifyCode
    });

    // In real-world: send this code via email
    console.log(`Verification code for ${email}: ${verifyCode}`);

    res.status(201).json({
      message: "User registered. Use the verify code to activate account",
      user: { id: user._id, name: user.name, email: user.email, isHost: user.isHost },
      verifyCode // for testing in Postman
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
