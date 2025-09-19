import mongoose from "mongoose";

const QuestionSchema = new mongoose.Schema({
  datasetId: mongoose.Schema.Types.ObjectId,
  question: String,
  answer: String,
  askedAt: { type: Date, default: Date.now }
});

export default mongoose.model("Question", QuestionSchema);
