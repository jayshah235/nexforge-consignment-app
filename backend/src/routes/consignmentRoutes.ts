import { Router } from 'express';
import type { Server as SocketServer } from 'socket.io';
import { ConsignmentController } from '../controllers';

export function createConsignmentRoutes(io: SocketServer): Router {
  const router = Router();
  const controller = new ConsignmentController(io);

  router.get('/locations', controller.getLocations);
  router.get('/consignments', controller.getConsignments);
  router.post('/consignments', controller.createConsignment);

  return router;
}

