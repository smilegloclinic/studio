
import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Clinic from '@/models/Clinic';

const initialClinics = [
  {
    id: "clinic-1",
    name: "Gomti Nagar",
    type: "Dental",
    description: "A leading dental clinic in Gomti Nagar.",
    status: "Active",
    address: { street: "123 Health St", city: "Lucknow", state: "Uttar Pradesh", zip: "226010", country: "India" },
    phone: "555-123-4567",
    email: "gomtinagar@clinicflow.com",
    website: "https://www.gomtinagar.clinicflow.com",
    timezone: "Asia/Kolkata",
    currency: "INR",
    language: "English",
    createdAt: "2024-01-01T00:00:00.000Z",
    workingHours: [
      { day: "monday", open: "09:00", close: "17:00", isClosed: false },
      { day: "tuesday", open: "09:00", close: "17:00", isClosed: false },
      { day: "wednesday", open: "09:00", close: "17:00", isClosed: false },
      { day: "thursday", open: "09:00", close: "17:00", isClosed: false },
      { day: "friday", open: "09:00", close: "17:00", isClosed: false },
      { day: "saturday", open: "10:00", close: "14:00", isClosed: false },
      { day: "sunday", open: "00:00", close: "00:00", isClosed: true }
    ]
  },
    {
    id: "clinic-2",
    name: "Indira Nagar",
    type: "Skin",
    description: "A leading skin clinic in Indira Nagar.",
    status: "Active",
    address: { street: "456 Wellness Ave", city: "Lucknow", state: "Uttar Pradesh", zip: "226016", country: "India" },
    phone: "555-987-6543",
    email: "indiranagar@clinicflow.com",
    website: "https://www.indiranagar.clinicflow.com",
    timezone: "Asia/Kolkata",
    currency: "INR",
    language: "English",
    createdAt: "2024-02-15T00:00:00.000Z",
    workingHours: [
      { day: "monday", open: "09:00", close: "18:00", isClosed: false },
      { day: "tuesday", open: "09:00", close: "18:00", isClosed: false },
      { day: "wednesday", open: "09:00", close: "18:00", isClosed: false },
      { day: "thursday", open: "09:00", close: "18:00", isClosed: false },
      { day: "friday", open: "09:00", close: "18:00", isClosed: false },
      { day: "saturday", open: "00:00", close: "00:00", isClosed: true },
      { day: "sunday", open: "00:00", close: "00:00", isClosed: true }
    ]
  },
    {
    id: "clinic-3",
    name: "Chowk",
    type: "Hair",
    description: "A leading hair clinic in Chowk.",
    status: "Inactive",
    address: { street: "789 Cure Blvd", city: "Lucknow", state: "Uttar Pradesh", zip: "226003", country: "India" },
    phone: "555-555-5555",
    email: "chowk@clinicflow.com",
    website: "https://www.chowk.clinicflow.com",
    timezone: "Asia/Kolkata",
    currency: "INR",
    language: "English",
    createdAt: "2023-11-20T00:00:00.000Z",
    workingHours: [
      { day: "monday", open: "10:00", close: "19:00", isClosed: false },
      { day: "tuesday", open: "10:00", close: "19:00", isClosed: false },
      { day: "wednesday", open: "10:00", close: "19:00", isClosed: false },
      { day: "thursday", open: "10:00", close: "19:00", isClosed: false },
      { day: "friday", open: "10:00", close: "19:00", isClosed: false },
      { day: "saturday", open: "10:00", close: "16:00", isClosed: false },
      { day: "sunday", open: "00:00", close: "00:00", isClosed: true }
    ]
  }
];

export async function GET() {
  await dbConnect();
  try {
    const count = await Clinic.countDocuments();
    if (count === 0) {
      await Clinic.insertMany(initialClinics);
    }
    const clinics = await Clinic.find({});
    return NextResponse.json({ success: true, data: clinics });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown server error';
    return NextResponse.json({ success: false, error: errorMessage }, { status: 500 });
  }
}

export async function POST(request: Request) {
  await dbConnect();
  try {
    const body = await request.json();
    if (!body.id) {
        body.id = `clinic-${Date.now()}`;
    }
    const clinic = await Clinic.create(body);
    return NextResponse.json({ success: true, data: clinic }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
