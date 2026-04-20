import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  }
}, { timestamps: true });

export default mongoose.model("todo", todoSchema);