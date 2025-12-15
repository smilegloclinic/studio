
import mongoose, { Schema, Document, models, Model } from 'mongoose';

export interface IService extends Document {
  id: string;
  name: string;
  description: string;
  category: "Dental" | "Skin" | "Hair" | "General";
  department: string;
  duration: number;
  price: number;
  isActive: boolean;
  maxBookingsPerDay: number;
}

const ServiceSchema: Schema<IService> = new Schema({
  id: { type: String, required: true, unique: true, index: true },
  name: { type: String, required: true },
  description: { type: String, required: true },
  category: {
    type: String,
    enum: ["Dental", "Skin", "Hair", "General"],
    required: true,
  },
  department: { type: String, required: true },
  duration: { type: Number, required: true },
  price: { type: Number, required: true },
  isActive: { type: Boolean, required: true },
  maxBookingsPerDay: { type: Number, required: true },
}, {
  collection: 'services',
  timestamps: true,
});

const Service: Model<IService> = models.Service || mongoose.model<IService>('Service', ServiceSchema);

export default Service;
