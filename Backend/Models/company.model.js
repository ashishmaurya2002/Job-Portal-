import mongoose from "mongoose";

const companySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique:true
     },
    description: { type: String },
    website: { type: String },
    location: { type: String },
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref:"User",
      required: true,
    },
    logo: { type: String },
  },
  { timestamps: true },
);

const Company = mongoose.model("company", companySchema);

export default Company;
