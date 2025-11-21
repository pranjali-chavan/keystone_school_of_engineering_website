import express from "express";
import { getAdmissionsInfo } from "../controllers/admissionsController.js";
const router = express.Router();
router.get("/", getAdmissionsInfo);
export default router;
