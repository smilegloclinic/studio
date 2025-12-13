
import mongoose, { Schema, Document, models, Model } from 'mongoose';

interface IInvoiceItem extends mongoose.Types.Subdocument {
    description: string;
    cost: number;
}

const InvoiceItemSchema = new Schema<IInvoiceItem>({
    description: { type: String, required: true },
    cost: { type: Number, required: true },
}, { _id: false });

export interface IInvoice extends Document {
  id: string;
  patientId: string;
  patientName: string;
  clinicId: string;
  amount: number;
  date: string;
  status: "Paid" | "Pending" | "Overdue";
  items: mongoose.Types.DocumentArray<IInvoiceItem>;
}

const InvoiceSchema: Schema<IInvoice> = new Schema({
  id: { type: String, required: true, unique: true, index: true },
  patientId: { type: String, required: true, index: true },
  patientName: { type: String, required: true },
  clinicId: { type: String, required: true, index: true },
  amount: { type: Number, required: true },
  date: { type: String, required: true },
  status: {
    type: String,
    enum: ["Paid", "Pending", "Overdue"],
    required: true,
  },
  items: [InvoiceItemSchema],
}, {
  collection: 'invoices',
  timestamps: true,
});

const Invoice: Model<IInvoice> = models.Invoice || mongoose.model<IInvoice>('Invoice', InvoiceSchema);

export default Invoice;
