import type { Request, Response } from 'express';
import { ConsignmentService } from '../services';
import { validateConsignment } from '../utils';
import type { Server as SocketServer } from 'socket.io';

export class ConsignmentController {
  private io: SocketServer;

  constructor(io: SocketServer) {
    this.io = io;
  }

  getLocations = (_req: Request, res: Response): void => {
    const locations = [
      'Perth',
      'Sydney',
      'Melbourne',
      'Brisbane',
      'Adelaide',
      'Darwin',
      'Hobart',
      'Canberra',
    ];

    res.json({ locations });
  };

  getConsignments = async (_req: Request, res: Response): Promise<void> => {
    try {
      const consignments = await ConsignmentService.getAll();
      res.json(consignments);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch consignments' });
    }
  };

  createConsignment = async (req: Request, res: Response): Promise<void> => {
    try {
      const validatedData = validateConsignment(req.body);
      const consignment = await ConsignmentService.create(validatedData);

      // Broadcast to all connected clients
      this.io.emit('consignment:created', consignment);

      res.status(201).json(consignment);
    } catch (error) {
      if (error instanceof Error) {
        res.status(400).json({ message: error.message });
      } else {
        res.status(400).json({ message: 'Invalid request data' });
      }
    }
  };
}

