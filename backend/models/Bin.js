import mongoose from "mongoose";

const binSchema = new mongoose.Schema({
  binId: { type: String, unique: true, required: true },
  location: String,
  lastScannedBy: String,
  lastScannedAt: Date,
});

export default mongoose.model("Bin", binSchema);
