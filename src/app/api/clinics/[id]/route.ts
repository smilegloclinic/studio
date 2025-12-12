
import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Clinic, { IClinic } from '@/models/Clinic';

// GET a single clinic by ID
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  await dbConnect();
  try {
    const clinic = await Clinic.findOne({ id: params.id });
    if (!clinic) {
      return NextResponse.json({ success: false, error: 'Clinic not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: clinic });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown server error';
    return NextResponse.json({ success: false, error: errorMessage }, { status: 500 });
  }
}

// UPDATE a clinic by ID
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  await dbConnect();
  try {
    const body: IClinic = await request.json();
    const clinic = await Clinic.findOneAndUpdate({ id: params.id }, body, {
      new: true,
      runValidators: true,
    });
    if (!clinic) {
      return NextResponse.json({ success: false, error: 'Clinic not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: clinic });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown server error';
    return NextResponse.json({ success: false, error: errorMessage }, { status: 400 });
  }
}

// DELETE a clinic by ID
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  await dbConnect();
  try {
    const deletedClinic = await Clinic.findOneAndDelete({ id: params.id });
    if (!deletedClinic) {
      return NextResponse.json({ success: false, error: 'Clinic not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: {} });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown server error';
    return NextResponse.json({ success: false, error: errorMessage }, { status: 500 });
  }
}
