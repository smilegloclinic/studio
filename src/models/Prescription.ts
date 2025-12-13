
import mongoose, { Schema, Document, models, Model } from 'mongoose';

export interface IPrescription extends Document {
  id: string;
  patientId: string;
  patientName: string;
  doctor: string;
  medication: string;
  dosage: string;
  quantity: number;
  dateIssued: string;
  expiryDate: string;
  status: 'Filled' | 'Pending' | 'Expired' | 'Cancelled';
  notes?: string;
}

const PrescriptionSchema: Schema<IPrescription> = new Schema({
  id: { type: String, required: true, unique: true, index: true },
  patientId: { type: String, required: true, index: true },
  patientName: { type: String, required: true },
  doctor: { type: String, required: true },
  medication: { type: String, required: true },
  dosage: { type: String, required: true },
  quantity: { type: Number, required: true },
  dateIssued: { type: String, required: true },
  expiryDate: { type: String, required: true },
  status: {
    type: String,
    enum: ['Filled', 'Pending', 'Expired', 'Cancelled'],
    required: true,
  },
  notes: { type: String },
}, {
  collection: 'prescriptions',
  timestamps: true,
});

const Prescription: Model<IPrescription> = models.Prescription || mongoose.model<IPrescription>('Prescription', PrescriptionSchema);

export default Prescription;
