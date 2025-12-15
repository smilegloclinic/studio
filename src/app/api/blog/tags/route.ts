
import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Tag from '@/models/Tag';

// Utility to generate a slug from a string
const generateSlug = (name: string) => {
    return name
        .toLowerCase()
        .replace(/ /g, '-')
        .replace(/[^\w-]+/g, '');
};

// GET all tags
export async function GET() {
  await dbConnect();
  try {
    const tags = await Tag.find({}).sort({ name: 1 });
    return NextResponse.json({ success: true, data: tags });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown server error';
    return NextResponse.json({ success: false, error: errorMessage }, { status: 500 });
  }
}

// CREATE a new tag
export async function POST(request: Request) {
  await dbConnect();
  try {
    const { name } = await request.json();
    if (!name) {
      return NextResponse.json({ success: false, error: 'Tag name is required' }, { status: 400 });
    }

    const slug = generateSlug(name);
    const tag = await Tag.create({ name, slug });
    
    return NextResponse.json({ success: true, data: tag }, { status: 201 });
  } catch (error: any) {
    // Handle duplicate key error
    if (error.code === 11000) {
      return NextResponse.json({ success: false, error: `A tag named '${error.keyValue.name}' already exists.` }, { status: 409 });
    }
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
