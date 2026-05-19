import { Router } from 'express';
import {
  checkoutVisitor,
  createVisitor,
  deleteVisitor,
  getVisitor,
  getVisitors,
  updateVisitor
} from '../controllers/visitorController.js';
import { validate } from '../middleware/validate.js';
import { idSchema, visitorSchema } from './schemas.js';

export const visitorRoutes = Router();

visitorRoutes.get('/', getVisitors);
visitorRoutes.post('/', validate(visitorSchema), createVisitor);
visitorRoutes.get('/:id', validate(idSchema), getVisitor);
visitorRoutes.put('/:id', validate(idSchema.merge(visitorSchema)), updateVisitor);
visitorRoutes.delete('/:id', validate(idSchema), deleteVisitor);
visitorRoutes.patch('/:id/checkout', validate(idSchema), checkoutVisitor);
