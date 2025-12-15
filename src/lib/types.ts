
import type { ImagePlaceholder } from "./placeholder-images";

export type Role = "Admin" | "Doctor" | "Receptionist" | "Finance" | "Author" | "Patient";

export type Clinic = {
  id: string;
  name: string;
  type: "Dental" | "Skin" | "Hair";
};

export type ClinicDetails = {
  _id?: string; // MongoDB's default ID
  id?: string;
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
};

export type SavedForm = {
  formType: 'skin' | 'dental' | 'orthodontics' | 'hair';
  date: string;
  data: any; // Can be more specific if you have typed form data
};


export type Patient = {
  id: string;
  name: string;
  email: string;
  phone: string;
  dob: string;
  gender: "Male" | "Female" | "Other";
  insurance: string;
  medicalHistory: string[];
  treatmentNotes: { date: string; note: string; doctor: string }[];
  address?: string;
  emergencyContact?: {
    name: string;
    relationship: string;
    phone: string;
  };
  bloodGroup?: string;
  height?: string;
  weight?: string;
  allergies?: string[];
  status?: 'active' | 'inactive';
  consultationForms?: SavedForm[];
};

export type Appointment = {
  id: string;
  patientId: string;
  patientName: string;
  clinicId: string;
  doctor: string;
  service: string;
  date: string;
  time: string;
  status: "Scheduled" | "Completed" | "Cancelled" | "Checked-in" | "No Show";
};

export type Invoice = {
  id: string;
  patientId: string;
  patientName: string;
  clinicId: string;
  amount: number;
  date: string;
  status: "Paid" | "Pending" | "Overdue";
  items: { description: string; cost: number }[];
};

export type Payment = {
    id: string;
    clinicId: string;
    patientId: string;
    patientName: string;
    invoiceId?: string;
    amount: number;
    date: string;
    method: "Credit Card" | "Debit Card" | "Bank Transfer" | "UPI" | "Cash";
    status: "Successful" | "Failed" | "Pending";
};

export type BlogPost = {
  id: string;
  title: string;
  author: string;
  date: string;
  content: string;
  image: ImagePlaceholder;
};

export type Lead = {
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
};

export type BeforeAfter = {
  id: string;
  title: string;
  beforeImage: ImagePlaceholder;
  afterImage: ImagePlaceholder;
};

export type Medicine = {
  id: string;
  clinicId: string;
  name: string;
  category: string;
  manufacturer: string;
  batchNumber: string;
  expiryDate: Date;
  quantity: number;
  unitPrice: number;
  supplier: string;
  lowStockAlert: number;
};

export type InventoryStats = {
  totalItems: number;
  lowStockItems: number;
  outOfStockItems: number;
  totalValue: number;
};

export type Service = {
  id: string;
  name: string;
  description: string;
  category: "Dental" | "Skin" | "Hair" | "General";
  department: string;
  duration: number; // in minutes
  price: number;
  isActive: boolean;
  maxBookingsPerDay: number;
};

export type Prescription = {
    id: string;
    clinicId: string;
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
};
