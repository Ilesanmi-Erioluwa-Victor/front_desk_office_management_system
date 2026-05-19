import { Router } from 'express';
import { exportCsv, records, summary } from '../controllers/dashboardController.js';

export const dashboardRoutes = Router();

dashboardRoutes.get('/summary', summary);
dashboardRoutes.get('/records', records);
dashboardRoutes.get('/export/visitors', exportCsv);
