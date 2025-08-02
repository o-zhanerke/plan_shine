import { Router } from "express";
import { listTips } from "../controllers/tipController.js";

const router = new Router();

router.get("/", listTips);

export default router;
