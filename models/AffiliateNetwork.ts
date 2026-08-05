import mongoose, { Schema, Document } from 'mongoose';

export interface IAffiliateNetwork extends Document {
  name: string;
  logo?: string;
  website?: string;
  commissionType?: string;
  commissionRate?: number;
  cookieDuration?: number;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

const AffiliateNetworkSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    logo: { type: String },
    website: { type: String },
    commissionType: { type: String },
    commissionRate: { type: Number },
    cookieDuration: { type: Number },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  },
  { timestamps: true }
);

export default mongoose.models.AffiliateNetwork || mongoose.model<IAffiliateNetwork>('AffiliateNetwork', AffiliateNetworkSchema);
