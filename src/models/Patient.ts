
import mongoose, { Schema, Document, models, Model } from 'mongoose';

const EmergencyContactSchema = new Schema({
  name: { type: String },
  relationship: { type: String },
  phone: { type: String },
}, { _id: false });

const TreatmentNoteSchema = new Schema({
  date: { type: String, required: true },
  note: { type: String, required: true },
  doctor: { type: String, required: true },
}, { _id: false });

const SavedFormSchema = new Schema({
    formType: { type: String, required: true },
    date: { type: String, required: true },
    data: { type: Schema.Types.Mixed, required: true },
}, { _id: false });


export interface IPatient extends Document {
  id: string;
  name: string;
  email: string;
  phone: string;
  dob: string;
  gender: "Male" | "Female" | "Other";
  insurance: string;
  medicalHistory: string[];
  treatmentNotes?: mongoose.Types.DocumentArray<mongoose.Document & { date: string; note: string; doctor: string }>;
  address?: string;
  emergencyContact?: mongoose.Document & {
    name: string;
    relationship: string;
    phone: string;
  };
  bloodGroup?: string;
  height?: string;
  weight?: string;
  allergies?: string[];
  status?: 'active' | 'inactive';
  consultationForms?: mongoose.Types.DocumentArray<mongoose.Document & { formType: string; date: string; data: any; }>;
}

const PatientSchema: Schema<IPatient> = new Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, required: true },
  dob: { type: String, required: true },
  gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
  insurance: { type: String, required: true },
  medicalHistory: { type: [String] },
  treatmentNotes: [TreatmentNoteSchema],
  address: { type: String },
  emergencyContact: { type: EmergencyContactSchema },
  bloodGroup: { type: String },
  height: { type: String },
  weight: { type: String },
  allergies: { type: [String] },
  status: { type: String, enum: ['active', 'inactive'] },
  consultationForms: [SavedFormSchema],
}, {
  collection: 'patients'
});

const Patient: Model<IPatient> = models.Patient || mongoose.model<IPatient>('Patient', PatientSchema);

export default Patient;
