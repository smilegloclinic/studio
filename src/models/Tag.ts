
import mongoose, { Schema, Document, models, Model } from 'mongoose';

export interface ITag extends Document {
  _id: string; // Add this line
  name: string;
  slug: string;
  createdAt: Date;
}

const TagSchema: Schema<ITag> = new Schema({
  name: {
    type: String,
    required: [true, 'Please provide a tag name.'],
    unique: true,
    trim: true,
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    trim: true,
  },
}, {
  timestamps: true,
  collection: 'blog_tags',
});

const Tag: Model<ITag> = models.Tag || mongoose.model<ITag>('Tag', TagSchema);

export default Tag;
