import mongoose, { Schema, model } from 'mongoose';
import type { Consignment, Dimensions } from '../types';

interface ConsignmentDocument extends Omit<Consignment, 'id'>, mongoose.Document {
  _id: mongoose.Types.ObjectId;
}

const DimensionsSchema = new Schema<Dimensions>({
  width: { type: Number, required: true, min: 1 },
  height: { type: Number, required: true, min: 1 },
  depth: { type: Number, required: true, min: 1 },
  unit: { type: String, enum: ['cm', 'mm'], required: true },
}, { _id: false });

const ConsignmentSchema = new Schema<ConsignmentDocument>({
  id: { type: String, required: true, unique: true, index: true },
  source: { type: String, required: true },
  destination: { type: String, required: true },
  weight: { type: Number, required: true, min: 1, max: 1000 },
  dimensions: { type: DimensionsSchema, required: true },
  createdAt: { type: String, required: true },
}, {
  timestamps: false,
  versionKey: false,
});

export const ConsignmentModel = model<ConsignmentDocument>('Consignment', ConsignmentSchema);

