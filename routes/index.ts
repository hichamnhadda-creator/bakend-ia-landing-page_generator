import { Router } from 'express';
import generateRoutes from './generate.routes';
import scraperRoutes from './scraper.routes';
import aiRoutes from './ai.routes';
import userRoutes from './user.routes';

const router = Router();

router.use('/generate', generateRoutes);
router.use('/scraper', scraperRoutes);
router.use('/ai', aiRoutes);
router.use('/user', userRoutes);

export default router;
