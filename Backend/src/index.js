
import express from "express";
import cors from "cors";
import morgan from "morgan";
import mongoose from "mongoose";
import dotenv from "dotenv";
import booksRoute from "./routes/books.js";
import { apiErrorHandler, notFoundHandler } from "./utils/apiResponse.js";

dotenv.config();

const PORT = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error("❌ ERROR: MONGODB_URI is not set in environment variables.");
  process.exit(1);
}

const app = express();


app.use(express.json());
app.use(morgan("dev"));

const frontendOrigin = process.env.FRONTEND_ORIGIN || "*";
app.use(cors({ origin: frontendOrigin }));


app.use("/api/books", booksRoute)
app.use(notFoundHandler);


app.use(apiErrorHandler);


mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log(" Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(` Book Explorer backend listening on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error(" Failed to connect to MongoDB:", err.message);
    process.exit(1);
  });
