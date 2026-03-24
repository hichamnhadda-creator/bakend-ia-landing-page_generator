import { Router } from 'express';
import { getUserPlan } from '../controllers/user.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

router.get('/plan', authMiddleware, getUserPlan);

export default router;
