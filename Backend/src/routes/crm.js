import express from 'express';
import { syncToCRM } from '../controllers/crmController.js';

const router = express.Router();

// POST /api/crm/sync - Sync extracted data to CRM
router.post('/sync', syncToCRM);

export default router;