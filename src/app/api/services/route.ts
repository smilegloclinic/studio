
import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Service from '@/models/Service';
import { services as initialServices } from '@/lib/services';

// GET all services
export async function GET() {
  await dbConnect();
  try {
    const count = await Service.countDocuments();
    if (count === 0) {
      // Seed the database if it's empty
      await Service.insertMany(initialServices);
    }
    const services = await Service.find({}).sort({ name: 1 });
    return NextResponse.json({ success: true, data: services });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown server error';
    return NextResponse.json({ success: false, error: errorMessage }, { status: 500 });
  }
}

// CREATE a new service
export async function POST(request: Request) {
  await dbConnect();
  try {
    const body = await request.json();
    if (!body.id) {
        body.id = `service-${Date.now()}`;
    }
    const service = await Service.create(body);
    return NextResponse.json({ success: true, data: service }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
