import express from "express";
import ThoughtController from "../controllers/ThoughtController.js";
import checkAuth from "../helpers/auth.js";

const router = express.Router();

router.get("/add", checkAuth, ThoughtController.createThought);
router.post("/add", checkAuth, ThoughtController.createThoughtPost);
router.get("/dashboard", checkAuth, ThoughtController.dashboard);
router.post("/remove", checkAuth, ThoughtController.removeThought);
router.get("/edit/:id", checkAuth, ThoughtController.editThought);
router.post("/edit", checkAuth, ThoughtController.editThoughtPost);
router.get("/", ThoughtController.showThoughts);

export default router;
