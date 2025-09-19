import mongoose from "mongoose";

const DatasetSchema = new mongoose.Schema({
  filename: String,
  filepath: String,
  uploadedAt: { type: Date, default: Date.now },
  summary: Object,
  conclusion: String
});

export default mongoose.model("Dataset", DatasetSchema);
