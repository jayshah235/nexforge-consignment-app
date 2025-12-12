import { z } from 'zod';
import type { CreateConsignmentDto } from '../types';

export const dimensionUnitSchema = z.enum(['cm', 'mm']);

export const dimensionsSchema = z
  .object({
    width: z.number().min(1),
    height: z.number().min(1),
    depth: z.number().min(1),
    unit: dimensionUnitSchema,
  })
  .refine(
    (data) => {
      const maxValue = data.unit === 'cm' ? 1200 : 12000; // 12 meters
      return data.width <= maxValue && data.height <= maxValue && data.depth <= maxValue;
    },
    {
      message: 'Each dimension cannot exceed 12 meters',
      path: ['width'],
    }
  );

export const createConsignmentSchema = z
  .object({
    source: z.string().min(1, 'Source is required'),
    destination: z.string().min(1, 'Destination is required'),
    weight: z.number().min(1, 'Weight must be at least 1 kg').max(1000, 'Weight cannot exceed 1000 kg'),
    dimensions: dimensionsSchema,
  })
  .refine((data) => data.source !== data.destination, {
    message: 'Source and destination cannot be the same',
    path: ['destination'],
  });

export function validateConsignment(data: unknown): CreateConsignmentDto {
  return createConsignmentSchema.parse(data);
}

