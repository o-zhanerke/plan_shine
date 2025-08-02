import { Router } from "express";
import { authenticate } from "../middleware/authMiddleware.js";
import { listQuotes, createQuote } from "../controllers/quoteController.js";

const router = new Router();

router.get("/", listQuotes);
router.post("/", authenticate, createQuote);

export default router;
