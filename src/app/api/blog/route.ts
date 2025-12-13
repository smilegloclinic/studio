
import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import BlogPost from '@/models/BlogPost';
import { blogPosts as initialBlogPosts } from '@/lib/data';

// GET all blog posts
export async function GET() {
  await dbConnect();
  try {
    const count = await BlogPost.countDocuments();
    if (count === 0) {
      // Seed the database if it's empty
      await BlogPost.insertMany(initialBlogPosts);
    }
    const posts = await BlogPost.find({}).sort({ date: -1 });
    return NextResponse.json({ success: true, data: posts });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown server error';
    return NextResponse.json({ success: false, error: errorMessage }, { status: 500 });
  }
}

// CREATE a new blog post
export async function POST(request: Request) {
  await dbConnect();
  try {
    const body = await request.json();
    if (!body.id) {
        body.id = `blog-${Date.now()}`;
    }
    const post = await BlogPost.create(body);
    return NextResponse.json({ success: true, data: post }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
