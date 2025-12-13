
import { Clinic, User, Patient, Appointment, Invoice, BlogPost, Lead, Medicine, InventoryStats, Prescription, Payment } from "@/lib/types";
import { getPlaceholderImage } from "./placeholder-images";

export const clinics: Clinic[] = [
  { id: "clinic-1", name: "Gomti Nagar", type: "Dental" },
  { id: "clinic-2", name: "Indira Nagar", type: "Skin" },
  { id: "clinic-3", name: "Chowk", type: "Hair" },
];

export const users: User[] = [
  { id: "user-1", name: "Dr. Evelyn Reed", email: "evelyn.reed@clinic.com", role: "Doctor", avatarUrl: "https://i.pravatar.cc/150?u=user-1", accessibleClinics: ["clinic-1", "clinic-2"] },
  { id: "user-2", name: "Alex Chen", email: "alex.chen@clinic.com", role: "Admin", avatarUrl: "https://i.pravatar.cc/150?u=user-2", accessibleClinics: ["clinic-1", "clinic-2", "clinic-3"] },
  { id: "user-3", name: "Maria Garcia", email: "maria.garcia@clinic.com", role: "Receptionist", avatarUrl: "https://i.pravatar.cc/150?u=user-3", accessibleClinics: ["clinic-1"] },
  { id: "user-4", name: "David Lee", email: "david.lee@clinic.com", role: "Finance", avatarUrl: "https://i.pravatar.cc/150?u=user-4", accessibleClinics: ["clinic-1", "clinic-2", "clinic-3"] },
  { id: "user-5", name: "Samantha Green", email: "samantha.green@clinic.com", role: "Author", avatarUrl: "https://i.pravatar.cc/150?u=user-5", accessibleClinics: ["clinic-1", "clinic-2", "clinic-3"] },
  { id: "user-6", name: "Dr. Ben Carter", email: "ben.carter@clinic.com", role: "Doctor", avatarUrl: "https://i.pravatar.cc/150?u=user-6", accessibleClinics: ["clinic-3"] },
  { id: "user-7", name: "John Doe", email: "john.doe@example.com", role: "Patient", avatarUrl: "https://i.pravatar.cc/150?u=patient-1", accessibleClinics: [] },
  { id: "user-8", name: "Dr. Reina Mueller", email: "reina.m@clinic.com", role: "Doctor", avatarUrl: "https://i.pravatar.cc/150?u=user-8", accessibleClinics: ["clinic-1"] },
  { id: "user-9", name: "Joan Ruecker", email: "joan.r@clinic.com", role: "Receptionist", avatarUrl: "https://i.pravatar.cc/150?u=user-9", accessibleClinics: ["clinic-1"] },
  { id: "user-10", name: "Jermaine Bogisich", email: "jermaine.b@clinic.com", role: "Receptionist", avatarUrl: "https://i.pravatar.cc/150?u=user-10", accessibleClinics: ["clinic-1", "clinic-2"]},
];

export const patients: Patient[] = [
  {
    id: "patient-1", name: "John Doe", email: "john.doe@example.com", phone: "555-0101", dob: "1985-05-15", gender: "Male", insurance: "Blue Cross",
    medicalHistory: ["Allergy to penicillin"], treatmentNotes: [{ date: "2023-10-26", note: "Annual check-up.", doctor: "Dr. Evelyn Reed" }],
    address: "123 Main St, Anytown, USA", emergencyContact: { name: "Jane Doe", relationship: "Wife", phone: "555-0102" }, bloodGroup: "O+", status: "active"
  },
  {
    id: "patient-2", name: "Jane Smith", email: "jane.smith@example.com", phone: "555-0102", dob: "1992-08-22", gender: "Female", insurance: "Aetna",
    medicalHistory: ["Asthma"], treatmentNotes: [{ date: "2023-11-10", note: "Follow-up on skin rash. Prescribed hydrocortisone.", doctor: "Dr. Evelyn Reed" }],
    address: "456 Oak Ave, Anytown, USA", emergencyContact: { name: "John Smith", relationship: "Husband", phone: "555-0101" }, bloodGroup: "A-", status: "active"
  },
  {
    id: "patient-3", name: "Michael Johnson", email: "michael.j@example.com", phone: "555-0103", dob: "1978-12-01", gender: "Male", insurance: "Cigna",
    medicalHistory: [], treatmentNotes: [],
    address: "789 Pine Ln, Anytown, USA", emergencyContact: { name: "Susan Johnson", relationship: "Mother", phone: "555-0104" }, bloodGroup: "B+", status: "inactive"
  },
  {
    id: "patient-4", name: "Emily Davis", email: "emily.d@example.com", phone: "555-0104", dob: "2001-03-30", gender: "Female", insurance: "UnitedHealthcare",
    medicalHistory: [], treatmentNotes: [{ date: "2024-01-15", note: "Initial consultation for hair loss.", doctor: "Dr. Ben Carter" }],
    address: "101 Maple Dr, Anytown, USA", emergencyContact: { name: "Robert Davis", relationship: "Father", phone: "555-0105" }, bloodGroup: "AB+", status: "active"
  },
    {
    id: "patient-5",
    name: "Autumn Bode",
    email: "autumn.bode@hotmail.com",
    phone: "(622) 217-8201",
    dob: "2005-06-29",
    gender: "Male",
    insurance: "Cigna",
    medicalHistory: [],
    treatmentNotes: [{ date: "2025-12-04", note: "Regular checkup", doctor: "Dr. Jana Mills" }],
    address: "76688 Stewart Trafficway Apt. 711",
    emergencyContact: {
      name: "Raquel Jenkins",
      relationship: "child",
      phone: "(916) 420-9789"
    },
    status: 'active'
  },
  { id: "patient-9", name: "Sadie Schmitt", email: "sadie.s@example.com", phone: "555-0109", dob: "1995-02-18", gender: "Female", insurance: "Kaiser", medicalHistory: [], treatmentNotes: [], status: "active" },
  { id: "patient-10", name: "Reina Mueller", email: "reina.m@example.com", phone: "555-0110", dob: "1988-11-05", gender: "Female", insurance: "Aetna", medicalHistory: [], treatmentNotes: [], status: "active" },
  { id: "patient-11", name: "Andy Renner", email: "andy.r@example.com", phone: "555-0111", dob: "1990-07-21", gender: "Male", insurance: "Cigna", medicalHistory: [], treatmentNotes: [], status: "active" },

];

const now = new Date();
const year = now.getFullYear();
const month = now.getMonth() + 1; // getMonth() is 0-indexed
const currentMonthStr = month.toString().padStart(2, '0');

const getDate = (day: number) => `${year}-${currentMonthStr}-${day.toString().padStart(2, '0')}`;

export const appointments: Appointment[] = [
  // Clinic 1 Appointments - Current Month
  { id: "appt-1", patientId: "patient-1", patientName: "John Doe", clinicId: "clinic-1", doctor: "Dr. Evelyn Reed", service: "Dental Cleaning", date: getDate(28), time: "10:00", status: "Scheduled" },
  { id: "appt-4", patientId: "patient-3", patientName: "Michael Johnson", clinicId: "clinic-1", doctor: "Dr. Evelyn Reed", service: "Wisdom Tooth Extraction", date: getDate(25), time: "09:00", status: "Completed" },
  { id: "appt-5", patientId: "patient-1", patientName: "John Doe", clinicId: "clinic-1", doctor: "Dr. Evelyn Reed", service: "Dental Filling", date: getDate(24), time: "15:00", status: "Cancelled" },
  { id: "appt-6", patientId: "patient-5", patientName: "Autumn Bode", clinicId: "clinic-1", doctor: "Dr. Evelyn Reed", service: "Root Canal", date: getDate(28), time: "12:00", status: "Scheduled" },
  { id: "appt-9", patientId: "patient-9", patientName: "Sadie Schmitt", clinicId: "clinic-1", doctor: "Dr. Reina Mueller", service: "Consultation", date: getDate(3), time: "10:30", status: "Completed" },
  { id: "appt-10", patientId: "patient-10", patientName: "Reina Mueller", clinicId: "clinic-1", doctor: "Dr. Evelyn Reed", service: "Follow-up", date: getDate(4), time: "11:00", status: "Scheduled" },
  { id: "appt-11", patientId: "patient-5", patientName: "Autumn Bode", clinicId: "clinic-1", doctor: "Dr. Evelyn Reed", service: "Check-up", date: getDate(4), time: "08:15", status: "Completed" },
  { id: "appt-12", patientId: "patient-11", patientName: "Andy Renner", clinicId: "clinic-1", doctor: "Dr. Evelyn Reed", service: "Dental X-Ray", date: getDate(10), time: "14:00", status: "Completed" },
  { id: "appt-13", patientId: "patient-5", patientName: "Autumn Bode", clinicId: "clinic-1", doctor: "Dr. Reina Mueller", service: "Emergency", date: getDate(10), time: "11:00", status: "Cancelled" },
  { id: "appt-14", patientId: "patient-1", patientName: "John Doe", clinicId: "clinic-1", doctor: "Dr. Evelyn Reed", service: "Consultation", date: getDate(8), time: "09:00", status: "Completed" },
  { id: "appt-15", patientId: "patient-2", patientName: "Jane Smith", clinicId: "clinic-1", doctor: "Dr. Reina Mueller", service: "Teeth Whitening", date: getDate(8), time: "11:00", status: "Completed" },
  { id: "appt-16", patientId: "patient-4", patientName: "Emily Davis", clinicId: "clinic-1", doctor: "Dr. Evelyn Reed", service: "Braces Adjustment", date: getDate(8), time: "14:30", status: "Checked-in" },
  { id: "appt-17", patientId: "patient-9", patientName: "Sadie Schmitt", clinicId: "clinic-1", doctor: "Dr. Reina Mueller", service: "Check-up", date: getDate(11), time: "15:00", status: "Completed" },
  { id: "appt-18", patientId: "patient-10", patientName: "Reina Mueller", clinicId: "clinic-1", doctor: "Dr. Evelyn Reed", service: "Dental Crown", date: getDate(12), time: "10:00", status: "Scheduled" },
  { id: "appt-19", patientId: "patient-11", patientName: "Andy Renner", clinicId: "clinic-1", doctor: "Dr. Evelyn Reed", service: "Follow-up", date: getDate(12), time: "12:00", status: "Completed" },
  { id: "appt-20", patientId: "patient-1", patientName: "John Doe", clinicId: "clinic-1", doctor: "Dr. Reina Mueller", service: "Emergency", date: getDate(15), time: "16:00", status: "Cancelled" },

  // Clinic 2 Appointments
  { id: "appt-2", patientId: "patient-2", patientName: "Jane Smith", clinicId: "clinic-2", doctor: "Dr. Evelyn Reed", service: "Skin Consultation", date: getDate(28), time: "11:30", status: "Checked-in" },
  { id: "appt-7", patientId: "patient-2", patientName: "Jane Smith", clinicId: "clinic-2", doctor: "Dr. Evelyn Reed", service: "Chemical Peel", date: `${year}-${(month+1).toString().padStart(2, '0')}-05`, time: "13:00", status: "Scheduled" },

  // Clinic 3 Appointments
  { id: "appt-3", patientId: "patient-4", patientName: "Emily Davis", clinicId: "clinic-3", doctor: "Dr. Ben Carter", service: "Hair Treatment", date: getDate(29), time: "14:00", status: "Scheduled" },
  { id: "appt-8", patientId: "patient-4", patientName: "Emily Davis", clinicId: "clinic-3", doctor: "Dr. Ben Carter", service: "Follow-up", date: `${year}-${(month+1).toString().padStart(2, '0')}-12`, time: "15:30", status: "Scheduled" },
];


export const invoices: Invoice[] = [
  // Clinic 1 Invoices
  { id: "inv-2", clinicId: "clinic-1", patientId: "patient-1", patientName: "John Doe", amount: 150.00, date: "2024-07-26", status: "Pending", items: [{ description: "Dental Cleaning & X-Ray", cost: 150.00 }] },
  { id: "inv-4", clinicId: "clinic-1", patientId: "patient-3", patientName: "Michael Johnson", amount: 1200.00, date: "2024-07-25", status: "Paid", items: [{ description: "Wisdom Tooth Extraction", cost: 1200.00 }] },

  // Clinic 2 Invoices
  { id: "inv-3", clinicId: "clinic-2", patientId: "patient-2", patientName: "Jane Smith", amount: 200.00, date: "2024-06-15", status: "Overdue", items: [{ description: "Skin Consultation", cost: 200.00 }] },
  
  // Clinic 3 Invoices
  { id: "inv-1", clinicId: "clinic-3", patientId: "patient-4", patientName: "Emily Davis", amount: 350.00, date: "2024-07-25", status: "Paid", items: [{ description: "Hair Treatment Session", cost: 350.00 }] },
];

export const payments: Payment[] = [
  { id: "pay_1", patientId: "patient-1", patientName: "John Doe", invoiceId: "inv-001", amount: 500.00, date: "2024-07-20", method: "Credit Card", status: "Successful" },
  { id: "pay_2", patientId: "patient-2", patientName: "Jane Smith", invoiceId: "inv-002", amount: 1200.00, date: "2024-07-19", method: "UPI", status: "Successful" },
  { id: "pay_3", patientId: "patient-3", patientName: "Michael Johnson", invoiceId: "inv-003", amount: 300.00, date: "2024-07-18", method: "Bank Transfer", status: "Failed" },
  { id: "pay_4", patientId: "patient-4", patientName: "Emily Davis", invoiceId: "inv-004", amount: 850.00, date: "2024-07-17", method: "Debit Card", status: "Successful" },
  { id: "pay_5", patientId: "patient-1", patientName: "David Lee", invoiceId: "inv-005", amount: 250.00, date: "2024-07-16", method: "Cash", status: "Successful" },
];

export const leads: Lead[] = [
    { id: "lead-1", clinicId: "clinic-1", name: "Araceli Deckow", email: "joe_dickinson11@gmail.com", phone: "887-657-9190 x5", status: "Converted", source: "Social", serviceInterest: "Lab tests", assignedTo: "Joan Ruecker", createdDate: "2025-11-11" },
    { id: "lead-2", clinicId: "clinic-1", name: "Eladio Schuppe", email: "louisa39@hotmail.com", phone: "502.861.1103 x8", status: "Contacted", source: "Advertisement", serviceInterest: "Pediatrics", assignedTo: "Jermaine Bogisich", createdDate: "2025-11-11" },
    { id: "lead-3", clinicId: "clinic-2", name: "Ryder Beahan", email: "rowena44@hotmail.com", phone: "551-659-6723", status: "Converted", source: "Walk-in", serviceInterest: "Cardiology", assignedTo: "Mrs. Gwendolyn Armstrong", createdDate: "2025-11-11" },
    { id: "lead-4", clinicId: "clinic-3", name: "Hermina Heller", email: "bailey_marquardt@hotmail.com", phone: "(430) 619-8365", status: "Converted", source: "Walk-in", serviceInterest: "Lab tests", assignedTo: "Shelly Kris", createdDate: "2025-11-11" },
    { id: "lead-5", clinicId: "clinic-1", name: "Mabel Mills", email: "gertrude_mosciski73@gmail.com", phone: "(330) 596-1476", status: "New", source: "Advertisement", serviceInterest: "General Checkup", assignedTo: "Joan Ruecker", createdDate: "2025-11-10" },
    { id: "lead-6", clinicId: "clinic-2", name: "Ava Mohr", email: "karli.murray@hotmail.com", phone: "348-928-1310", status: "Lost", source: "Advertisement", serviceInterest: "Dermatology", assignedTo: "Jermaine Bogisich", createdDate: "2025-11-09" },
    { id: "lead-7", clinicId: "clinic-1", name: "Quinten Littel", email: "quinten.littel@example.com", phone: "1-391-505-3629", status: "New", source: "Referral", serviceInterest: "Dental Cleaning", assignedTo: "Joan Ruecker", createdDate: "2025-11-12" },
];


export const blogPosts: BlogPost[] = [
  {
    id: "blog-1",
    title: "5 Tips for a Brighter, Healthier Smile",
    author: "Samantha Green",
    date: "2024-07-15",
    content: "Maintaining a healthy smile is easier than you think. Here are five simple tips you can incorporate into your daily routine...",
    image: getPlaceholderImage('blog-post-1'),
  },
  {
    id: "blog-2",
    title: "Understanding Your Skin Type",
    author: "Samantha Green",
    date: "2024-07-20",
    content: "Do you know if you have oily, dry, or combination skin? Understanding your skin type is the first step towards an effective skincare regimen...",
    image: getPlaceholderImage('blog-post-2'),
  },
];

export const inventory: Medicine[] = [
  { id: 'item-1', name: 'Paracetamol 500mg', category: 'Analgesics', manufacturer: 'Pharma Co', batchNumber: 'PC500-001', expiryDate: new Date('2025-12-31'), quantity: 150, unitPrice: 0.5, supplier: 'MedSupply Inc.', lowStockAlert: 50 },
  { id: 'item-2', name: 'Amoxicillin 250mg', category: 'Antibiotics', manufacturer: 'HealthWell', batchNumber: 'AMX250-002', expiryDate: new Date('2026-06-30'), quantity: 40, unitPrice: 1.2, supplier: 'Global Pharma', lowStockAlert: 20 },
  { id: 'item-3', name: 'Ibuprofen 200mg', category: 'Analgesics', manufacturer: 'Pharma Co', batchNumber: 'IBU200-003', expiryDate: new Date('2024-10-31'), quantity: 80, unitPrice: 0.8, supplier: 'MedSupply Inc.', lowStockAlert: 30 },
  { id: 'item-4', name: 'Saline Solution 1L', category: 'IV Fluids', manufacturer: 'HealthWell', batchNumber: 'SAL1L-004', expiryDate: new Date('2027-01-31'), quantity: 120, unitPrice: 2.5, supplier: 'Global Pharma', lowStockAlert: 25 },
  { id: 'item-5', name: 'Gauze Pads (Sterile)', category: 'Disposables', manufacturer: 'MediCare', batchNumber: 'GPAD-005', expiryDate: new Date('2028-01-01'), quantity: 500, unitPrice: 0.1, supplier: 'FirstAid Supplies', lowStockAlert: 100 },
  { id: 'item-6', name: 'Disposable Syringes 5ml', category: 'Disposables', manufacturer: 'MediCare', batchNumber: 'SYR5ML-006', expiryDate: new Date('2028-05-31'), quantity: 8, unitPrice: 0.2, supplier: 'FirstAid Supplies', lowStockAlert: 10 },
  { id: 'item-7', name: 'Ciprofloxacin 500mg', category: 'Antibiotics', manufacturer: 'HealthWell', batchNumber: 'CIP500-007', expiryDate: new Date('2025-08-31'), quantity: 0, unitPrice: 1.5, supplier: 'Global Pharma', lowStockAlert: 15 },
];

export const inventoryStats: InventoryStats = {
  totalItems: inventory.length,
  lowStockItems: inventory.filter(m => m.quantity > 0 && m.quantity <= m.lowStockAlert).length,
  outOfStockItems: inventory.filter(m => m.quantity === 0).length,
  totalValue: inventory.reduce((sum, m) => sum + m.quantity * m.unitPrice, 0),
};

export const prescriptions: Prescription[] = [
  { id: 'RX-202407-001', patientId: 'patient-1', patientName: 'John Doe', doctor: 'Dr. Evelyn Reed', medication: 'Amoxicillin', dosage: '500mg, twice a day', quantity: 20, dateIssued: getDate(15), expiryDate: `${year}-08-15`, status: 'Filled' },
  { id: 'RX-202407-002', patientId: 'patient-2', patientName: 'Jane Smith', doctor: 'Dr. Evelyn Reed', medication: 'Ibuprofen', dosage: '200mg, as needed for pain', quantity: 30, dateIssued: getDate(18), expiryDate: `${year}-09-18`, status: 'Pending' },
  { id: 'RX-202407-003', patientId: 'patient-4', patientName: 'Emily Davis', doctor: 'Dr. Ben Carter', medication: 'Minoxidil 5%', dosage: 'Apply to scalp once daily', quantity: 1, dateIssued: getDate(20), expiryDate: `${year + 1}-07-20`, status: 'Filled' },
  { id: 'RX-202406-001', patientId: 'patient-3', patientName: 'Michael Johnson', doctor: 'Dr. Evelyn Reed', medication: 'Paracetamol', dosage: '500mg, every 6 hours', quantity: 50, dateIssued: `${year}-06-10`, expiryDate: `${year}-07-10`, status: 'Expired' },
  { id: 'RX-202407-004', patientId: 'patient-9', patientName: 'Sadie Schmitt', doctor: 'Dr. Reina Mueller', medication: 'Lisinopril', dosage: '10mg, once daily', quantity: 30, dateIssued: getDate(5), expiryDate: `${year}-08-05`, status: 'Cancelled' },
];
