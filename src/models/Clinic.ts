
import mongoose, { Schema, Document, models, Model } from 'mongoose';

const WorkingHourSchema = new Schema({
  day: { type: String, required: true },
  open: { type: String, required: true },
  close: { type: String, required: true },
  isClosed: { type: Boolean, required: true },
}, { _id: false });

const AddressSchema = new Schema({
  street: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  zip: { type: String, required: true },
  country: { type: String, required: true },
}, { _id: false });

export interface IClinic extends Document {
  id: string;
  name: string;
  type: "Dental" | "Skin" | "Hair";
  description?: string;
  status: 'Active' | 'Inactive';
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
  phone: string;
  email: string;
  website?: string;
  timezone: string;
  currency: string;
  language: string;
  createdAt: string;
  workingHours: {
    day: string;
    open: string;
    close: string;
    isClosed: boolean;
  }[];
}

const ClinicSchema: Schema<IClinic> = new Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  type: { type: String, enum: ["Dental", "Skin", "Hair"], required: true },
  description: { type: String },
  status: { type: String, enum: ['Active', 'Inactive'], required: true },
  address: { type: AddressSchema, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  website: { type: String },
  timezone: { type: String, required: true },
  currency: { type: String, required: true },
  language: { type: String, required: true },
  createdAt: { type: String, required: true },
  workingHours: [WorkingHourSchema],
}, {
  collection: 'clinics' // Explicitly set collection name
});

const Clinic: Model<IClinic> = models.Clinic || mongoose.model<IClinic>('Clinic', ClinicSchema);

export default Clinic;
