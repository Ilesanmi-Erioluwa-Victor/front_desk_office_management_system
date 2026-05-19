import { Router } from 'express';
import { createInquiry, getInquiries, resolveInquiry, updateInquiry } from '../controllers/inquiryController.js';
import { validate } from '../middleware/validate.js';
import { idSchema, inquirySchema, resolveInquirySchema } from './schemas.js';

export const inquiryRoutes = Router();

inquiryRoutes.get('/', getInquiries);
inquiryRoutes.post('/', validate(inquirySchema), createInquiry);
inquiryRoutes.put('/:id', validate(idSchema.merge(inquirySchema)), updateInquiry);
inquiryRoutes.patch('/:id/resolve', validate(resolveInquirySchema), resolveInquiry);
