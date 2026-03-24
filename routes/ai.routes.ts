import { Router } from 'express';
import { generateAIContent } from '../controllers/ai.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

router.post('/generate-text', authMiddleware, generateAIContent);

export default router;
