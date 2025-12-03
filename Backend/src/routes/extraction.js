import express from 'express';
import { extractData } from '../controllers/extractionController.js';

const router = express.Router();

// POST /api/extract - Extract CRM data from meeting summary
router.post('/', extractData);

export default router;