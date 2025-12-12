export type DimensionUnit = 'cm' | 'mm';

export interface Dimensions {
  width: number;
  height: number;
  depth: number;
  unit: DimensionUnit;
}

export interface Consignment {
  id: string;
  source: string;
  destination: string;
  weight: number;
  dimensions: Dimensions;
  createdAt: string;
}

export interface CreateConsignmentDto {
  source: string;
  destination: string;
  weight: number;
  dimensions: Dimensions;
}

export interface LocationResponse {
  locations: string[];
}

