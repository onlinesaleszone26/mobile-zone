import mongoose, { Schema, Document } from 'mongoose';

export interface ISiteSettings extends Document {
  websiteName: string;
  logo?: string;
  favicon?: string;
  contactInfo: {
    email?: string;
    phone?: string;
    address?: string;
  };
  socialLinks: {
    facebook?: string;
    instagram?: string;
    youtube?: string;
    tiktok?: string;
    linkedin?: string;
    whatsapp?: string;
    messenger?: string;
  };
  analyticsCodes: {
    googleAnalytics?: string;
    metaPixel?: string;
  };
  seoDefaults: {
    title?: string;
    description?: string;
  };
  maintenanceMode: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const SiteSettingsSchema: Schema = new Schema(
  {
    websiteName: { type: String, required: true },
    logo: { type: String },
    favicon: { type: String },
    contactInfo: {
      email: { type: String },
      phone: { type: String },
      address: { type: String },
    },
    socialLinks: {
      facebook: { type: String },
      instagram: { type: String },
      youtube: { type: String },
      tiktok: { type: String },
      linkedin: { type: String },
      whatsapp: { type: String },
      messenger: { type: String },
    },
    analyticsCodes: {
      googleAnalytics: { type: String },
      metaPixel: { type: String },
    },
    seoDefaults: {
      title: { type: String },
      description: { type: String },
    },
    maintenanceMode: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export default mongoose.models.SiteSettings || mongoose.model<ISiteSettings>('SiteSettings', SiteSettingsSchema);
