
import mongoose, { Schema, Document, models, Model } from 'mongoose';

interface IImagePlaceholder {
    id: string;
    description: string;
    imageUrl: string;
    imageHint: string;
}

const ImagePlaceholderSchema = new Schema<IImagePlaceholder>({
    id: { type: String, required: true },
    description: { type: String, required: true },
    imageUrl: { type: String, required: true },
    imageHint: { type: String, required: true },
}, { _id: false });


export interface IBlogPost extends Document {
  id: string;
  title: string;
  author: string;
  date: string;
  content: string;
  image: IImagePlaceholder;
  category?: string;
  tags?: string[];
}

const BlogPostSchema: Schema<IBlogPost> = new Schema({
  id: { type: String, required: true, unique: true, index: true },
  title: { type: String, required: true },
  author: { type: String, required: true },
  date: { type: String, required: true },
  content: { type: String, required: true },
  image: { type: ImagePlaceholderSchema, required: true },
  category: { type: String },
  tags: { type: [String] },
}, {
  collection: 'blogposts',
  timestamps: true,
});

const BlogPost: Model<IBlogPost> = models.BlogPost || mongoose.model<IBlogPost>('BlogPost', BlogPostSchema);

export default BlogPost;
