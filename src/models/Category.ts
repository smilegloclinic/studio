
import mongoose, { Schema, Document, models, Model } from 'mongoose';

export interface ICategory extends Document {
  name: string;
  slug: string;
  createdAt: Date;
}

const CategorySchema: Schema<ICategory> = new Schema({
  name: {
    type: String,
    required: [true, 'Please provide a category name.'],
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
  collection: 'blog_categories',
});

const Category: Model<ICategory> = models.Category || mongoose.model<ICategory>('Category', CategorySchema);

export default Category;
