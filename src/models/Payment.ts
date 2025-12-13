
import mongoose, { Schema, Document, models, Model } from 'mongoose';

export interface IPayment extends Document {
  id: string;
  patientId: string;
  patientName: string;
  invoiceId?: string;
  amount: number;
  date: string;
  method: "Credit Card" | "Debit Card" | "Bank Transfer" | "UPI" | "Cash";
  status: "Successful" | "Failed" | "Pending";
  transactionId?: string;
}

const PaymentSchema: Schema<IPayment> = new Schema({
  id: { type: String, required: true, unique: true, index: true },
  patientId: { type: String, required: true, index: true },
  patientName: { type: String, required: true },
  invoiceId: { type: String, index: true },
  amount: { type: Number, required: true },
  date: { type: String, required: true },
  method: {
    type: String,
    enum: ["Credit Card", "Debit Card", "Bank Transfer", "UPI", "Cash"],
    required: true,
  },
  status: {
    type: String,
    enum: ["Successful", "Failed", "Pending"],
    required: true,
  },
  transactionId: { type: String },
}, {
  collection: 'payments',
  timestamps: true,
});

const Payment: Model<IPayment> = models.Payment || mongoose.model<IPayment>('Payment', PaymentSchema);

export default Payment;
