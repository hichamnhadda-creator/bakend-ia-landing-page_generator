import { Request, Response, NextFunction } from 'express';
import { saveLandingPage } from '../models/LandingPage';
import { logger } from '../utils/logger';

export const generateLandingPage = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { productId, theme = 'modern' } = req.body;
    const user = (req as any).user; // from auth middleware

    if (!user) {
       res.status(401).json({ message: 'Unauthorized' });
       return;
    }

    if (!productId) {
       res.status(400).json({ message: 'productId is required' });
       return;
    }

    logger.info(`Generating landing page for product ${productId} by user ${user.id}`);

    // Mock generation delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    const mockContentHTML = `
      <div class="landing-page ${theme}">
        <h1>Amazing Product</h1>
        <p>This product will change your life.</p>
        <button>Buy Now</button>
      </div>
    `;

    const newPage = await saveLandingPage({
      userId: user.id,
      productId,
      title: 'Generated Landing Page',
      content: mockContentHTML,
      theme,
      status: 'draft'
    });

    if (!newPage) {
      res.status(500).json({ message: 'Failed to save landing page to Supabase' });
      return;
    }

    res.status(201).json({
      message: 'Landing page generated successfully',
      data: newPage
    });
  } catch (error) {
    next(error);
  }
};
