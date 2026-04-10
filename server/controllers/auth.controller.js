import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { getDb } from "../config/db.js";

export const register = async (req, res) => {
  const { username, email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  await getDb().collection("users").insertOne({
    username,
    email,
    password: hashedPassword,
  });
  res.json({ Message: "User Created" });
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await getDb().collection("users").findOne({ email });
  if (!user) {
    return res.status(400).json({ Message: "User Not Found" });
  }
  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    return res.status(400).json({ Message: "Invalid Password" });
  }
  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET);
  res.json({ token });
};
