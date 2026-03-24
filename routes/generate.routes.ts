import { Router } from 'express';
import { generateLandingPage } from '../controllers/generate.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// Protect this route
router.post('/', authMiddleware, generateLandingPage);

export default router;
