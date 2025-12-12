import type { Consignment, CreateConsignmentDto } from '../types';
import { generateConsignmentId } from '../utils';
import { ConsignmentModel } from '../models/Consignment';

export class ConsignmentService {
  static async getAll(): Promise<Consignment[]> {
    const consignments = await ConsignmentModel.find({}).lean().exec();
    return consignments.map((doc: any) => {
      const { _id, ...consignment } = doc;
      return consignment as Consignment;
    });
  }

  static async create(dto: CreateConsignmentDto): Promise<Consignment> {
    const consignment: Consignment = {
      id: generateConsignmentId(),
      ...dto,
      createdAt: new Date().toISOString(),
    };

    const doc = new ConsignmentModel(consignment);
    await doc.save();
    
    const { _id, ...savedConsignment } = doc.toObject();
    return savedConsignment as Consignment;
  }

  static async getById(id: string): Promise<Consignment | null> {
    const doc = await ConsignmentModel.findOne({ id }).lean().exec();
    if (!doc) return null;
    
    const { _id, ...consignment } = doc as any;
    return consignment as Consignment;
  }

  static async deleteById(id: string): Promise<boolean> {
    const result = await ConsignmentModel.deleteOne({ id }).exec();
    return result.deletedCount > 0;
  }
}

