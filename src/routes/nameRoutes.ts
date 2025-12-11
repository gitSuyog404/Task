import { Router } from "express";
import { searchNames } from "../controllers/nameController";

const router = Router();

router.post("/search", searchNames);
export default router;
