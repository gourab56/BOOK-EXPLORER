
import express from "express";
import { listBooks, getBookById } from "../controllers/bookController.js";

const router = express.Router();

router.get("/", listBooks);


router.get("/:id", getBookById);

export default router;
