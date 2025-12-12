
import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Clinic from '@/models/Clinic';
import { clinics as initialClinicsData } from '@/lib/data';

// A helper function to create full clinic details from the simple initial data
const createFullClinicDetails = (clinic: { id: string; name: string; type: 'Dental' | 'Skin' | 'Hair' }) => ({
  ...clinic,
  description: `A leading ${clinic.type.toLowerCase()} clinic in ${clinic.name}.`,
  status: 'Active',
  address: {
    street: '123 Health St',
    city: 'Wellness City',
    state: 'State',
    zip: '12345',
    country: 'India',
  },
  phone: '555-123-4567',
  email: `${clinic.name.toLowerCase().replace(/\s+/g, '')}@clinicflow.com`,
  website: `https://www.${clinic.name.toLowerCase().replace(/\s+/g, '')}.clinicflow.com`,
  timezone: 'Asia/Kolkata',
  currency: 'INR',
  language: 'English',
  createdAt: new Date().toISOString(),
  workingHours: [
    { day: 'monday', open: '09:00', close: '17:00', isClosed: false },
    { day: 'tuesday', open: '09:00', close: '17:00', isClosed: false },
    { day: 'wednesday', open: '09:00', close: '17:00', isClosed: false },
    { day: 'thursday', open: '09:00', close: '17:00', isClosed: false },
    { day: 'friday', open: '09:00', close: '17:00', isClosed: false },
    { day: 'saturday', open: '10:00', close: '14:00', isClosed: false },
    { day: 'sunday', open: '00:00', close: '00:00', isClosed: true },
  ],
});


export async function GET() {
  await dbConnect();
  try {
    const count = await Clinic.countDocuments();
    if (count === 0) {
      const fullClinicsData = initialClinicsData.map(createFullClinicDetails);
      await Clinic.insertMany(fullClinicsData);
    }
    const clinics = await Clinic.find({});
    return NextResponse.json({ success: true, data: clinics });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Server Error' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  await dbConnect();
  try {
    const body = await request.json();
    // Ensure a unique ID if one isn't provided
    if (!body.id) {
        body.id = `clinic-${Date.now()}`;
    }
    const clinic = await Clinic.create(body);
    return NextResponse.json({ success: true, data: clinic }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
