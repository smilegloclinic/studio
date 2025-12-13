
import mongoose, { Schema, Document, models, Model } from 'mongoose';

export interface IAppointment extends Document {
  id: string;
  patientId: string;
  patientName: string;
  clinicId: string;
  doctor: string;
  service: string;
  date: string;
  time: string;
  status: "Scheduled" | "Completed" | "Cancelled" | "Checked-in" | "No Show";
  notes?: string;
}

const AppointmentSchema: Schema<IAppointment> = new Schema({
  id: { type: String, required: true, unique: true, index: true },
  patientId: { type: String, required: true, index: true },
  patientName: { type: String, required: true },
  clinicId: { type: String, required: true, index: true },
  doctor: { type: String, required: true },
  service: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  status: {
    type: String,
    enum: ["Scheduled", "Completed", "Cancelled", "Checked-in", "No Show"],
    required: true,
  },
  notes: { type: String },
}, {
  collection: 'appointments',
  timestamps: true,
});

const Appointment: Model<IAppointment> = models.Appointment || mongoose.model<IAppointment>('Appointment', AppointmentSchema);

export default Appointment;
