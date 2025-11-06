// models/Image.js
import mongoose from "mongoose";

const ImageSchema = new mongoose.Schema({
  src: { type: String, required: true },
  title: { type: String, required: true },
  size: { type: String, default: "col-span-1 row-span-1" },
});

export default mongoose.models.Image || mongoose.model("Image", ImageSchema);
