import { Router } from "express";
import multer from "multer";
import { register, login } from "../controllers/authController.js";

const upload = multer({ dest: "uploads/" });
const router = new Router();

router.post("/register", upload.single("avatar"), register);
router.post("/login", login);

export default router;
