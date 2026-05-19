import { Router } from 'express';
import {
  createAppointment,
  getAppointments,
  updateAppointment,
  updateAppointmentStatus
} from '../controllers/appointmentController.js';
import { validate } from '../middleware/validate.js';
import { appointmentSchema, appointmentStatusSchema, idSchema } from './schemas.js';

export const appointmentRoutes = Router();

appointmentRoutes.get('/', getAppointments);
appointmentRoutes.post('/', validate(appointmentSchema), createAppointment);
appointmentRoutes.put('/:id', validate(idSchema.merge(appointmentSchema)), updateAppointment);
appointmentRoutes.patch('/:id/status', validate(appointmentStatusSchema), updateAppointmentStatus);
