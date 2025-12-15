
import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Patient from '@/models/Patient';
import { patients as initialPatients } from '@/lib/data';

// GET all patients
export async function GET() {
  await dbConnect();
  try {
    const count = await Patient.countDocuments();
    if (count === 0) {
      // Seed the database only if it's empty
      await Patient.insertMany(initialPatients).catch(error => {
        // Ignore duplicate key errors during seeding, in case of a race condition.
        if (error.code !== 11000) {
          throw error;
        }
      });
    }
    const patients = await Patient.find({});
    return NextResponse.json({ success: true, data: patients });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown server error';
    return NextResponse.json({ success: false, error: errorMessage }, { status: 500 });
  }
}

// CREATE a new patient
export async function POST(request: Request) {
  await dbConnect();
  try {
    const body = await request.json();
    // Ensure a unique ID if not provided
    if (!body.id) {
        body.id = `patient-${Date.now()}`;
    }
    const patient = await Patient.create(body);
    return NextResponse.json({ success: true, data: patient }, { status: 201 });
  } catch (error: any) {
    if (error.code === 11000 && error.keyPattern?.email) {
      return NextResponse.json({ success: false, error: `A patient with the email '${error.keyValue.email}' already exists.` }, { status: 409 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
