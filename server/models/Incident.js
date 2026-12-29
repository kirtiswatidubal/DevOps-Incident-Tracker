import mongoose from "mongoose";

const incidentSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, "Title is required"], trim: true, maxlength: 100 },
    description: { type: String, trim: true, maxlength: 1000 },
    service: { type: String, required: [true, "Service is required"], trim: true },
    severity: { type: String, enum: ["Low", "Medium", "High", "Critical"], default: "Low" },
    status: { type: String, enum: ["Open", "In Progress", "Resolved"], default: "Open" },
    assignee: { type: String, trim: true },
    resolvedAt: { type: Date, default: null },
  },
  { timestamps: true } // adds createdAt and updatedAt
);

export default mongoose.model("Incident", incidentSchema);