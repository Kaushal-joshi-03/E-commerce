import mongoose from 'mongoose';
import { BANNER_PLACEMENTS, BANNER_PLACEMENT_LIST } from '../constants/tags.js';

const bannerSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Banner title is required'],
      trim: true,
      maxlength: 150,
    },
    subtitle: {
      type: String,
      trim: true,
      default: '',
    },
    image: {
      url: { type: String, required: true },
      publicId: { type: String, default: '' },
    },
    linkUrl: {
      type: String,
      trim: true,
      default: '',
    },
    placement: {
      type: String,
      enum: BANNER_PLACEMENT_LIST,
      default: BANNER_PLACEMENTS.HERO,
      index: true,
    },
    priority: {
      type: Number,
      default: 0,
      index: true,
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
    startDate: {
      type: Date,
      default: null,
    },
    endDate: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

bannerSchema.index({ placement: 1, isActive: 1, priority: -1 });

export const Banner = mongoose.model('Banner', bannerSchema);
export default Banner;
