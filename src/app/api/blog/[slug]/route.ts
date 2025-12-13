
import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import BlogPost, { IBlogPost } from '@/models/BlogPost';

// GET a single blog post by slug
export async function GET(
  request: Request,
  { params }: { params: { slug: string } }
) {
  await dbConnect();
  try {
    const post = await BlogPost.findOne({ id: params.slug });
    if (!post) {
      return NextResponse.json({ success: false, error: 'Post not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: post });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown server error';
    return NextResponse.json({ success: false, error: errorMessage }, { status: 500 });
  }
}

// UPDATE a blog post by slug
export async function PUT(
  request: Request,
  { params }: { params: { slug: string } }
) {
  await dbConnect();
  try {
    const body: IBlogPost = await request.json();
    const post = await BlogPost.findOneAndUpdate({ id: params.slug }, body, {
      new: true,
      runValidators: true,
    });
    if (!post) {
      return NextResponse.json({ success: false, error: 'Post not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: post });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown server error';
    return NextResponse.json({ success: false, error: errorMessage }, { status: 400 });
  }
}

// DELETE a blog post by slug
export async function DELETE(
  request: Request,
  { params }: { params: { slug: string } }
) {
  await dbConnect();
  try {
    const deletedPost = await BlogPost.findOneAndDelete({ id: params.slug });
    if (!deletedPost) {
      return NextResponse.json({ success: false, error: 'Post not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, data: {} });
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown server error';
    return NextResponse.json({ success: false, error: errorMessage }, { status: 500 });
  }
}
