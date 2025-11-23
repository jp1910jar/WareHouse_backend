import mongoose from "mongoose";

const crmSchema = new mongoose.Schema({
  name: { type: String, required: true },
  company: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  address: { type: String, required: true },
  city: { type: String, required: true },
  pincode: { type: String, required: true },
  state: { type: String, required: true },
  requirements: { type: String },
  customRequirement: { type: String },
  quantity: { type: Number, required: true, min: 1 },
  status: { type: String, default: "Pending" },
  dealStatus: { type: String, default: "qualified" },
  type: { type: String, default: "Lead" },  // <-- enum removed
  image: { type: String, default: null },
  createdAt: { type: Date, default: Date.now },
});

const CrmData = mongoose.model("CrmData", crmSchema);

export default CrmData;
