import { Router } from 'express';
import { generateLandingPage, getUserLandingPages, getLandingPageDetails } from '../controllers/generate.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// Protect these routes
router.post('/', authMiddleware, generateLandingPage);
router.get('/', authMiddleware, getUserLandingPages);
router.get('/:id', authMiddleware, getLandingPageDetails);

export default router;
