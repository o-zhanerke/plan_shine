import { Router } from "express";
import multer from "multer";
import { authenticate } from "../middleware/authMiddleware.js";
import { getProfile, editProfile } from "../controllers/profileController.js";

const upload = multer({ dest: "uploads/" });
const router = new Router();

// защищённый роут
router.use(authenticate);

// получить профиль
router.get("/", getProfile);

// обновить профиль (имя, email, пароль, аватар)
router.patch(
  "/",
  upload.single("avatar"),
  editProfile
);

export default router;
