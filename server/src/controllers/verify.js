import User from "../model/userModel.js";

export const verifyUser = async (req, res) => {
  try {
    const { email, code } = req.body;

    if (!email || !code)
      return res.status(400).json({ message: "Email and code required" });

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    if (user.isVerified)
      return res.status(400).json({ message: "User already verified" });

    if (user.verifyCode !== Number(code))
      return res.status(400).json({ message: "Invalid verification code" });

    user.isVerified = true;
    user.verifyCode = null; // remove code after verification
    await user.save();

    res.json({ message: "User verified successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
