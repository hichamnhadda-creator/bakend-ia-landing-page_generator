import { Router } from 'express';
import { scrapeProduct } from '../controllers/scraper.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

router.post('/scrape', authMiddleware, scrapeProduct);

export default router;
