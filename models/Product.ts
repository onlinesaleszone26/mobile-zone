import mongoose, { Schema, Document } from 'mongoose';

export interface IProduct extends Document {
  name: string;
  slug: string;
  shortDescription: string;
  description: string;
  images: string[];
  gallery: string[];
  brand: mongoose.Types.ObjectId;
  category: mongoose.Types.ObjectId;
  subCategory?: mongoose.Types.ObjectId;
  regularPrice: number;
  discountPrice?: number;
  affiliateUrl: string;
  affiliateNetwork: mongoose.Types.ObjectId;
  affiliateStore?: string;
  specifications: Record<string, string>;
  pros: string[];
  cons: string[];
  tags: string[];
  featured: boolean;
  trending: boolean;
  popular: boolean;
  clickCount: number;
  status: 'active' | 'draft' | 'archived';
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    shortDescription: { type: String, required: true },
    description: { type: String, required: true },
    images: [{ type: String }],
    gallery: [{ type: String }],
    brand: { type: mongoose.Schema.Types.ObjectId, ref: 'Brand' },
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    subCategory: { type: mongoose.Schema.Types.ObjectId, ref: 'Category' },
    regularPrice: { type: Number, required: true },
    discountPrice: { type: Number },
    affiliateUrl: { type: String, required: true },
    affiliateNetwork: { type: mongoose.Schema.Types.ObjectId, ref: 'AffiliateNetwork' },
    affiliateStore: { type: String },
    specifications: { type: Map, of: String },
    pros: [{ type: String }],
    cons: [{ type: String }],
    tags: [{ type: String }],
    featured: { type: Boolean, default: false },
    trending: { type: Boolean, default: false },
    popular: { type: Boolean, default: false },
    clickCount: { type: Number, default: 0 },
    status: { type: String, enum: ['active', 'draft', 'archived'], default: 'active' },
    seoTitle: { type: String },
    seoDescription: { type: String },
    seoKeywords: { type: String },
  },
  { timestamps: true }
);

export default mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);
