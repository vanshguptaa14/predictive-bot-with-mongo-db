import express from "express";
import mongoose from "mongoose";
import multer from "multer";
import cors from "cors";
import { spawn } from "child_process";
import path from "path";
import { fileURLToPath } from "url";
import Dataset from "./models/Dataset.js";
import Question from "./models/Question.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

//  Connect to MongoDB
mongoose.connect(
  "mongodb+srv://vanshguptaa654:vanshguptaa654@cluster0.lbtnknj.mongodb.net/analytics",
  { useNewUrlParser: true, useUnifiedTopology: true }
);
console.log("Connected to MongoDB");

// Multer for file uploads
const upload = multer({ dest: "uploads/" });

// Upload endpoint
app.post("/api/upload", upload.single("file"), async (req, res) => {
  const filePath = req.file.path;
  const target = req.body.target || "";

  const py = spawn("python3", [
    path.join(__dirname, "../python/analyze.py"),
    filePath,
    target
  ]);

  let stdout = "";
  py.stdout.on("data", (data) => (stdout += data.toString()));
  py.stderr.on("data", (data) => console.error(data.toString()));

  py.on("close", async () => {
    try {
      const result = JSON.parse(stdout);
      const dataset = await Dataset.create({
        filename: req.file.originalname,
        filepath: filePath,
        summary: result.summary,
        conclusion: result.conclusion
      });
      res.json({ ...result, datasetId: dataset._id, filePath });
    } catch (err) {
      res.status(500).json({ error: "Analysis failed", details: err.message });
    }
  });
});

// Q&A endpoint
app.post("/api/question", async (req, res) => {
  const { question, filePath, datasetId } = req.body;

  const py = spawn("python3", [
    path.join(__dirname, "../python/qa.py"),
    filePath,
    question
  ]);

  let stdout = "";
  py.stdout.on("data", (data) => (stdout += data.toString()));

  py.on("close", async () => {
    const answer = stdout.trim();
    if (datasetId) {
      await Question.create({ datasetId, question, answer });
    }
    res.json({ answer });
  });
});

app.listen(4000, () =>
  console.log("Server running on http://localhost:4000")
);
