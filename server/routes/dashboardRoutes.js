import { Router } from 'express';
import { requireAuth } from '../auth/requireAuth.js';
import { assistantReply, getDashboard } from '../controllers/dashboardController.js';

const router = Router();

router.get('/', requireAuth, getDashboard);
router.post('/assistant', requireAuth, assistantReply);

export default router;
