import mongoose from "mongoose";

const LeadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    altPhone: { type: String, trim: true },
    email: { type: String, trim: true, lowercase: true },
    altEmail: { type: String, trim: true, lowercase: true },

    status: {
      type: String,
      enum: ["New", "Contacted", "Qualified", "Lost", "Converted"],
      default: "New",
    },

    qualification: {
      type: String,
      enum: ["High School", "Diploma", "Graduate", "Post Graduate", "Other"],
    },

    interestField: {
      type: String,
      enum: ["Web Development", "Mobile Development", "Data Science", "AI/ML", "Other"],
    },

    source: {
      type: String,
      enum: ["Website", "Referral", "Advertisement", "Event", "Other"],
      default: "Website",
    },

    assignedTo: { type: String, trim: true }, // could also be a ref to User

    jobInterest: { type: String, trim: true },

    state: { type: String, trim: true },
    city: { type: String, trim: true },
    passoutYear: { type: Number },

    heardFrom: { type: String, trim: true },
  },
  { timestamps: true }
);

 LeadSchema.index({ phone: 1, email: 1 }, { unique: true, sparse: true });

export const Lead = mongoose.model("Lead", LeadSchema);
