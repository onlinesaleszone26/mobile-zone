import mongoose, { Schema, Document } from 'mongoose';

export interface IClickTrack extends Document {
  productId: mongoose.Types.ObjectId;
  clickTimestamp: Date;
  referrer?: string;
  device?: string;
  browser?: string;
  country?: string;
}

const ClickTrackSchema: Schema = new Schema(
  {
    productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    clickTimestamp: { type: Date, default: Date.now },
    referrer: { type: String },
    device: { type: String },
    browser: { type: String },
    country: { type: String },
  }
);

export default mongoose.models.ClickTrack || mongoose.model<IClickTrack>('ClickTrack', ClickTrackSchema);
