
import mongoose, { Schema, Document, models, Model } from 'mongoose';

export interface ILead extends Document {
  id: string;
  clinicId: string;
  name: string;
  email: string;
  phone: string;
  status: "Converted" | "Contacted" | "Lost" | "New";
  source: "Social" | "Advertisement" | "Walk-in" | "Referral" | "Website";
  serviceInterest: string;
  assignedTo: string;
  createdDate: string;
}

const LeadSchema: Schema<ILead> = new Schema({
  id: { type: String, required: true, unique: true, index: true },
  clinicId: { type: String, required: true, index: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  status: {
    type: String,
    enum: ["Converted", "Contacted", "Lost", "New"],
    required: true,
  },
  source: {
    type: String,
    enum: ["Social", "Advertisement", "Walk-in", "Referral", "Website"],
    required: true,
  },
  serviceInterest: { type: String, required: true },
  assignedTo: { type: String, required: true },
  createdDate: { type: String, required: true },
}, {
  collection: 'leads',
  timestamps: true,
});

const Lead: Model<ILead> = models.Lead || mongoose.model<ILead>('Lead', LeadSchema);

export default Lead;
