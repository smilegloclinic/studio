
import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Lead from '@/models/Lead';
import { leads as initialLeads } from '@/lib/data';

// GET all leads
export async function GET() {
  await dbConnect();
  try {
    const count = await Lead.countDocuments();
    if (count === 0) {
      // Seed the database if it's empty
      await Lead.insertMany(initialLeads);
    }
    const leads = await Lead.find({}).sort({ createdDate: -1 });
    return NextResponse.json({ success: true, data: leads });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown server error';
    return NextResponse.json({ success: false, error: errorMessage }, { status: 500 });
  }
}

// CREATE a new lead
export async function POST(request: Request) {
  await dbConnect();
  try {
    const body = await request.json();
    if (!body.id) {
        body.id = `lead-${Date.now()}`;
    }
    const lead = await Lead.create(body);
    return NextResponse.json({ success: true, data: lead }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
