import bcrypt from "bcrypt";
import { findUserById, updateUser } from "../models/userModel.js";

export const getProfile = async (req, res) => {
  try {
    const user = await findUserById(req.user.id);
    if (!user) return res.status(404).json({ message: "Пользователь не найден" });
    res.json(user);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const editProfile = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    let passwordHash;
    if (password) {
      passwordHash = await bcrypt.hash(password, 10);
    }
    const avatarUrl = req.file ? `/uploads/${req.file.filename}` : undefined;

    const updated = await updateUser({
      id: req.user.id,
      name,
      email,
      passwordHash,
      avatarUrl,
    });
    res.json(updated);
  } catch (e) {
    // Счетчик дублирования email
    if (e.code === "23505") {
      return res.status(400).json({ message: "Email уже используется" });
    }
    res.status(500).json({ message: e.message });
  }
};
