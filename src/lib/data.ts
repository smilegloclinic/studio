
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
  { id: "user-7", name: "Priya Sharma", email: "priya.sharma@example.com", role: "Patient", avatarUrl: "https://i.pravatar.cc/150?u=patient-1", accessibleClinics: [] },
  { id: "user-8", name: "Dr. Reina Mueller", email: "reina.m@clinic.com", role: "Doctor", avatarUrl: "https://i.pravatar.cc/150?u=user-8", accessibleClinics: ["clinic-1"] },
  { id: "user-9", name: "Joan Ruecker", email: "joan.r@clinic.com", role: "Receptionist", avatarUrl: "https://i.pravatar.cc/150?u=user-9", accessibleClinics: ["clinic-1", "clinic-2"] },
  { id: "user-10", name: "Jermaine Bogisich", email: "jermaine.b@clinic.com", role: "Receptionist", avatarUrl: "https://i.pravatar.cc/150?u=user-10", accessibleClinics: ["clinic-1", "clinic-2"]},
];

export const patients: Patient[] = [
  {
    id: "patient-1",
    name: "Aarav Sharma",
    email: "aarav.sharma@example.com",
    phone: "9876543210",
    dob: "1988-03-12",
    gender: "Male",
    insurance: "Star Health",
    medicalHistory: ["Hypertension"],
    treatmentNotes: [{ date: "2023-12-10", note: "Routine dental check-up and cleaning.", doctor: "Dr. Evelyn Reed" }],
    address: "A-123, Sector 15, Noida, UP",
    emergencyContact: { name: "Anika Sharma", relationship: "Wife", phone: "9876543211" },
    bloodGroup: "A+",
    height: "175cm",
    weight: "78kg",
    allergies: ["Dust"],
    status: "active"
  },
  {
    id: "patient-2",
    name: "Diya Patel",
    email: "diya.patel@example.com",
    phone: "9988776655",
    dob: "1995-07-21",
    gender: "Female",
    insurance: "HDFC Ergo",
    medicalHistory: ["None"],
    treatmentNotes: [{ date: "2024-01-05", note: "Consultation for acne treatment.", doctor: "Dr. Evelyn Reed" }],
    address: "B-45, Rajajinagar, Bengaluru, KA",
    emergencyContact: { name: "Rohan Patel", relationship: "Husband", phone: "9988776654" },
    bloodGroup: "B+",
    height: "162cm",
    weight: "55kg",
    allergies: ["None"],
    status: "active"
  },
  {
    id: "patient-3",
    name: "Vihaan Singh",
    email: "vihaan.singh@example.com",
    phone: "9123456789",
    dob: "1982-11-30",
    gender: "Male",
    insurance: "ICICI Lombard",
    medicalHistory: ["Diabetes Type 2"],
    treatmentNotes: [],
    address: "12, Park Street, Kolkata, WB",
    emergencyContact: { name: "Priya Singh", relationship: "Wife", phone: "9123456788" },
    bloodGroup: "O+",
    height: "180cm",
    weight: "85kg",
    allergies: ["Pollen"],
    status: "inactive"
  },
  {
    id: "patient-4",
    name: "Ananya Gupta",
    email: "ananya.gupta@example.com",
    phone: "9898989898",
    dob: "2002-01-15",
    gender: "Female",
    insurance: "Bajaj Allianz",
    medicalHistory: ["None"],
    treatmentNotes: [{ date: "2024-02-20", note: "Initial consultation for hair fall.", doctor: "Dr. Ben Carter" }],
    address: "Flat 501, Sunshine Apartments, Powai, Mumbai, MH",
    emergencyContact: { name: "Alok Gupta", relationship: "Father", phone: "9898989897" },
    bloodGroup: "AB+",
    height: "165cm",
    weight: "58kg",
    allergies: ["None"],
    status: "active"
  },
  {
    id: "patient-5",
    name: "Kabir Khan",
    email: "kabir.khan@example.com",
    phone: "8887776665",
    dob: "1975-09-05",
    gender: "Male",
    insurance: "Max Bupa",
    medicalHistory: ["High Cholesterol"],
    treatmentNotes: [{ date: "2023-11-25", note: "Root canal treatment.", doctor: "Dr. Reina Mueller" }],
    address: "House 78, Jubilee Hills, Hyderabad, TS",
    emergencyContact: { name: "Fatima Khan", relationship: "Wife", phone: "8887776664" },
    bloodGroup: "B-",
    height: "170cm",
    weight: "75kg",
    allergies: ["Sulfa drugs"],
    status: "active"
  },
  {
    id: "patient-6",
    name: "Isha Reddy",
    email: "isha.reddy@example.com",
    phone: "7778889990",
    dob: "1998-05-25",
    gender: "Female",
    insurance: "Apollo Munich",
    medicalHistory: ["None"],
    treatmentNotes: [{ date: "2024-03-01", note: "Laser hair removal session.", doctor: "Dr. Ben Carter" }],
    address: "34, Anna Nagar, Chennai, TN",
    emergencyContact: { name: "Arjun Reddy", relationship: "Brother", phone: "7778889991" },
    bloodGroup: "O-",
    height: "160cm",
    weight: "52kg",
    allergies: ["None"],
    status: "active"
  },
  {
    id: "patient-7",
    name: "Rohan Mehra",
    email: "rohan.mehra@example.com",
    phone: "8765432109",
    dob: "1990-08-19",
    gender: "Male",
    insurance: "LIC Health",
    medicalHistory: ["None"],
    treatmentNotes: [],
    address: "C-9, Vasant Kunj, New Delhi, DL",
    emergencyContact: { name: "Sunita Mehra", relationship: "Mother", phone: "8765432108" },
    bloodGroup: "A+",
    height: "178cm",
    weight: "82kg",
    allergies: ["Peanuts"],
    status: "inactive"
  },
  {
    id: "patient-8",
    name: "Saanvi Iyer",
    email: "saanvi.iyer@example.com",
    phone: "9001002003",
    dob: "2005-02-10",
    gender: "Female",
    insurance: "New India Assurance",
    medicalHistory: ["None"],
    treatmentNotes: [{ date: "2024-02-15", note: "Braces adjustment.", doctor: "Dr. Evelyn Reed" }],
    address: "56, Indiranagar, Bengaluru, KA",
    emergencyContact: { name: "Rajesh Iyer", relationship: "Father", phone: "9001002004" },
    bloodGroup: "B+",
    height: "158cm",
    weight: "48kg",
    allergies: ["None"],
    status: "active"
  },
  {
    id: "patient-9",
    name: "Arjun Desai",
    email: "arjun.desai@example.com",
    phone: "9998887776",
    dob: "1983-04-01",
    gender: "Male",
    insurance: "Reliance General",
    medicalHistory: ["Migraine"],
    treatmentNotes: [{ date: "2024-03-10", note: "Consultation for skin tag removal.", doctor: "Dr. Evelyn Reed" }],
    address: "21, Satellite, Ahmedabad, GJ",
    emergencyContact: { name: "Neha Desai", relationship: "Wife", phone: "9998887775" },
    bloodGroup: "O+",
    height: "182cm",
    weight: "90kg",
    allergies: ["Latex"],
    status: "active"
  },
  {
    id: "patient-10",
    name: "Myra Chatterjee",
    email: "myra.chatterjee@example.com",
    phone: "8080808080",
    dob: "1992-12-08",
    gender: "Female",
    insurance: "Tata AIG",
    medicalHistory: ["Hypothyroidism"],
    treatmentNotes: [],
    address: "Flat 10B, Alipore, Kolkata, WB",
    emergencyContact: { name: "Amit Chatterjee", relationship: "Husband", phone: "8080808081" },
    bloodGroup: "A-",
    height: "163cm",
    weight: "60kg",
    allergies: ["None"],
    status: "active"
  }
];


const now = new Date();
const year = now.getFullYear();
const month = now.getMonth() + 1; // getMonth() is 0-indexed
const currentMonthStr = month.toString().padStart(2, '0');

const getDate = (day: number) => `${year}-${currentMonthStr}-${day.toString().padStart(2, '0')}`;

export const appointments: Appointment[] = [
  // Clinic 1 Appointments - Current Month
  { id: "appt-1", patientId: "patient-1", patientName: "Aarav Sharma", clinicId: "clinic-1", doctor: "Dr. Evelyn Reed", service: "Dental Cleaning", date: getDate(28), time: "10:00", status: "Scheduled" },
  { id: "appt-4", patientId: "patient-3", patientName: "Vihaan Singh", clinicId: "clinic-1", doctor: "Dr. Evelyn Reed", service: "Wisdom Tooth Extraction", date: getDate(25), time: "09:00", status: "Completed" },
  { id: "appt-5", patientId: "patient-1", patientName: "Aarav Sharma", clinicId: "clinic-1", doctor: "Dr. Evelyn Reed", service: "Dental Filling", date: getDate(24), time: "15:00", status: "Cancelled" },
  { id: "appt-6", patientId: "patient-5", patientName: "Kabir Khan", clinicId: "clinic-1", doctor: "Dr. Evelyn Reed", service: "Root Canal", date: getDate(28), time: "12:00", status: "Scheduled" },
  { id: "appt-9", patientId: "patient-9", patientName: "Arjun Desai", clinicId: "clinic-1", doctor: "Dr. Reina Mueller", service: "Consultation", date: getDate(3), time: "10:30", status: "Completed" },
  { id: "appt-10", patientId: "patient-10", patientName: "Myra Chatterjee", clinicId: "clinic-1", doctor: "Dr. Evelyn Reed", service: "Follow-up", date: getDate(4), time: "11:00", status: "Scheduled" },
  { id: "appt-11", patientId: "patient-5", patientName: "Kabir Khan", clinicId: "clinic-1", doctor: "Dr. Evelyn Reed", service: "Check-up", date: getDate(4), time: "08:15", status: "Completed" },
  { id: "appt-12", patientId: "patient-7", patientName: "Rohan Mehra", clinicId: "clinic-1", doctor: "Dr. Evelyn Reed", service: "Dental X-Ray", date: getDate(10), time: "14:00", status: "Completed" },
  { id: "appt-13", patientId: "patient-5", patientName: "Kabir Khan", clinicId: "clinic-1", doctor: "Dr. Reina Mueller", service: "Emergency", date: getDate(10), time: "11:00", status: "Cancelled" },
  { id: "appt-14", patientId: "patient-1", patientName: "Aarav Sharma", clinicId: "clinic-1", doctor: "Dr. Evelyn Reed", service: "Consultation", date: getDate(8), time: "09:00", status: "Completed" },
  { id: "appt-15", patientId: "patient-2", patientName: "Diya Patel", clinicId: "clinic-1", doctor: "Dr. Reina Mueller", service: "Teeth Whitening", date: getDate(8), time: "11:00", status: "Completed" },
  { id: "appt-16", patientId: "patient-4", patientName: "Ananya Gupta", clinicId: "clinic-1", doctor: "Dr. Evelyn Reed", service: "Braces Adjustment", date: getDate(8), time: "14:30", status: "Checked-in" },
  { id: "appt-17", patientId: "patient-9", patientName: "Arjun Desai", clinicId: "clinic-1", doctor: "Dr. Reina Mueller", service: "Check-up", date: getDate(11), time: "15:00", status: "Completed" },
  { id: "appt-18", patientId: "patient-10", patientName: "Myra Chatterjee", clinicId: "clinic-1", doctor: "Dr. Evelyn Reed", service: "Dental Crown", date: getDate(12), time: "10:00", status: "Scheduled" },
  { id: "appt-19", patientId: "patient-7", patientName: "Rohan Mehra", clinicId: "clinic-1", doctor: "Dr. Evelyn Reed", service: "Follow-up", date: getDate(12), time: "12:00", status: "Completed" },
  { id: "appt-20", patientId: "patient-1", patientName: "Aarav Sharma", clinicId: "clinic-1", doctor: "Dr. Reina Mueller", service: "Emergency", date: getDate(15), time: "16:00", status: "Cancelled" },

  // Clinic 2 Appointments
  { id: "appt-2", patientId: "patient-2", patientName: "Diya Patel", clinicId: "clinic-2", doctor: "Dr. Evelyn Reed", service: "Skin Consultation", date: getDate(28), time: "11:30", status: "Checked-in" },
  { id: "appt-7", patientId: "patient-2", patientName: "Diya Patel", clinicId: "clinic-2", doctor: "Dr. Evelyn Reed", service: "Chemical Peel", date: `${year}-${(month+1).toString().padStart(2, '0')}-05`, time: "13:00", status: "Scheduled" },

  // Clinic 3 Appointments
  { id: "appt-3", patientId: "patient-4", patientName: "Ananya Gupta", clinicId: "clinic-3", doctor: "Dr. Ben Carter", service: "Hair Treatment", date: getDate(29), time: "14:00", status: "Scheduled" },
  { id: "appt-8", patientId: "patient-4", patientName: "Ananya Gupta", clinicId: "clinic-3", doctor: "Dr. Ben Carter", service: "Follow-up", date: `${year}-${(month+1).toString().padStart(2, '0')}-12`, time: "15:30", status: "Scheduled" },
];


export const invoices: Invoice[] = [
  // Clinic 1 Invoices
  { id: "inv-2", clinicId: "clinic-1", patientId: "patient-1", patientName: "Aarav Sharma", amount: 150.00, date: "2024-07-26", status: "Pending", items: [{ description: "Dental Cleaning & X-Ray", cost: 150.00 }] },
  { id: "inv-4", clinicId: "clinic-1", patientId: "patient-3", patientName: "Vihaan Singh", amount: 1200.00, date: "2024-07-25", status: "Paid", items: [{ description: "Wisdom Tooth Extraction", cost: 1200.00 }] },

  // Clinic 2 Invoices
  { id: "inv-3", clinicId: "clinic-2", patientId: "patient-2", patientName: "Diya Patel", amount: 200.00, date: "2024-06-15", status: "Overdue", items: [{ description: "Skin Consultation", cost: 200.00 }] },
  
  // Clinic 3 Invoices
  { id: "inv-1", clinicId: "clinic-3", patientId: "patient-4", patientName: "Ananya Gupta", amount: 350.00, date: "2024-07-25", status: "Paid", items: [{ description: "Hair Treatment Session", cost: 350.00 }] },
];

export const payments: Payment[] = [
  { id: "pay_1", clinicId: "clinic-1", patientId: "patient-1", patientName: "Aarav Sharma", invoiceId: "inv-001", amount: 500.00, date: "2024-07-20", method: "Credit Card", status: "Successful" },
  { id: "pay_2", clinicId: "clinic-2", patientId: "patient-2", patientName: "Diya Patel", invoiceId: "inv-002", amount: 1200.00, date: "2024-07-19", method: "UPI", status: "Successful" },
  { id: "pay_3", clinicId: "clinic-1", patientId: "patient-3", patientName: "Vihaan Singh", invoiceId: "inv-003", amount: 300.00, date: "2024-07-18", method: "Bank Transfer", status: "Failed" },
  { id: "pay_4", clinicId: "clinic-3", patientId: "patient-4", patientName: "Ananya Gupta", invoiceId: "inv-004", amount: 850.00, date: "2024-07-17", method: "Debit Card", status: "Successful" },
  { id: "pay_5", clinicId: "clinic-1", patientId: "patient-1", patientName: "Aarav Sharma", invoiceId: "inv-005", amount: 250.00, date: "2024-07-16", method: "Cash", status: "Successful" },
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
  { id: 'item-1', clinicId: "clinic-1", name: 'Paracetamol 500mg', category: 'Analgesics', manufacturer: 'Pharma Co', batchNumber: 'PC500-001', expiryDate: new Date('2025-12-31'), quantity: 150, unitPrice: 0.5, supplier: 'MedSupply Inc.', lowStockAlert: 50 },
  { id: 'item-2', clinicId: "clinic-1", name: 'Amoxicillin 250mg', category: 'Antibiotics', manufacturer: 'HealthWell', batchNumber: 'AMX250-002', expiryDate: new Date('2026-06-30'), quantity: 40, unitPrice: 1.2, supplier: 'Global Pharma', lowStockAlert: 20 },
  { id: 'item-3', clinicId: "clinic-2", name: 'Ibuprofen 200mg', category: 'Analgesics', manufacturer: 'Pharma Co', batchNumber: 'IBU200-003', expiryDate: new Date('2024-10-31'), quantity: 80, unitPrice: 0.8, supplier: 'MedSupply Inc.', lowStockAlert: 30 },
  { id: 'item-4', clinicId: "clinic-2", name: 'Saline Solution 1L', category: 'IV Fluids', manufacturer: 'HealthWell', batchNumber: 'SAL1L-004', expiryDate: new Date('2027-01-31'), quantity: 120, unitPrice: 2.5, supplier: 'Global Pharma', lowStockAlert: 25 },
  { id: 'item-5', clinicId: "clinic-1", name: 'Gauze Pads (Sterile)', category: 'Disposables', manufacturer: 'MediCare', batchNumber: 'GPAD-005', expiryDate: new Date('2028-01-01'), quantity: 500, unitPrice: 0.1, supplier: 'FirstAid Supplies', lowStockAlert: 100 },
  { id: 'item-6', clinicId: "clinic-3", name: 'Disposable Syringes 5ml', category: 'Disposables', manufacturer: 'MediCare', batchNumber: 'SYR5ML-006', expiryDate: new Date('2028-05-31'), quantity: 8, unitPrice: 0.2, supplier: 'FirstAid Supplies', lowStockAlert: 10 },
  { id: 'item-7', clinicId: "clinic-3", name: 'Ciprofloxacin 500mg', category: 'Antibiotics', manufacturer: 'HealthWell', batchNumber: 'CIP500-007', expiryDate: new Date('2025-08-31'), quantity: 0, unitPrice: 1.5, supplier: 'Global Pharma', lowStockAlert: 15 },
];

export const inventoryStats: InventoryStats = {
  totalItems: inventory.length,
  lowStockItems: inventory.filter(m => m.quantity > 0 && m.quantity <= m.lowStockAlert).length,
  outOfStockItems: inventory.filter(m => m.quantity === 0).length,
  totalValue: inventory.reduce((sum, m) => sum + m.quantity * m.unitPrice, 0),
};

export const prescriptions: Prescription[] = [
  { id: 'RX-202407-001', clinicId: "clinic-1", patientId: 'patient-1', patientName: 'Aarav Sharma', doctor: 'Dr. Evelyn Reed', medication: 'Amoxicillin', dosage: '500mg, twice a day', quantity: 20, dateIssued: getDate(15), expiryDate: `${year}-08-15`, status: 'Filled' },
  { id: 'RX-202407-002', clinicId: "clinic-2", patientId: 'patient-2', patientName: 'Diya Patel', doctor: 'Dr. Evelyn Reed', medication: 'Ibuprofen', dosage: '200mg, as needed for pain', quantity: 30, dateIssued: getDate(18), expiryDate: `${year}-09-18`, status: 'Pending' },
  { id: 'RX-202407-003', clinicId: "clinic-3", patientId: 'patient-4', patientName: 'Ananya Gupta', doctor: 'Dr. Ben Carter', medication: 'Minoxidil 5%', dosage: 'Apply to scalp once daily', quantity: 1, dateIssued: getDate(20), expiryDate: `${year + 1}-07-20`, status: 'Filled' },
  { id: 'RX-202406-001', clinicId: "clinic-1", patientId: 'patient-3', patientName: 'Vihaan Singh', doctor: 'Dr. Evelyn Reed', medication: 'Paracetamol', dosage: '500mg, every 6 hours', quantity: 50, dateIssued: `${year}-06-10`, expiryDate: `${year}-07-10`, status: 'Expired' },
  { id: 'RX-202407-004', clinicId: "clinic-2", patientId: 'patient-9', patientName: 'Arjun Desai', doctor: 'Dr. Reina Mueller', medication: 'Lisinopril', dosage: '10mg, once daily', quantity: 30, dateIssued: getDate(5), expiryDate: `${year}-08-05`, status: 'Cancelled' },
];
