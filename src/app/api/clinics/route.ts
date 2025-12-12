
import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Clinic from '@/models/Clinic';

export async function GET() {
  await dbConnect();
  try {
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
