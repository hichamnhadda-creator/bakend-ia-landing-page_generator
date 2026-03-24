import { Request, Response, NextFunction } from 'express';
import { saveProduct } from '../models/Product';
import { logger } from '../utils/logger';

export const scrapeProduct = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const { url } = req.body;
    const user = (req as any).user;

    if (!user) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }

    if (!url) {
      res.status(400).json({ message: 'Product URL is required' });
      return;
    }

    logger.info(`Scraping product ${url} for user ${user.id}`);

    // Mock scraping delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Mock scraped data
    const scrapedName = 'Scraped Awesome Product';
    const scrapedDesc = 'This description was scraped from the URL provided.';
    const scrapedFeatures = ['Scraped Feature 1', 'Scraped Feature 2'];

    const newProduct = await saveProduct({
      userId: user.id,
      url,
      name: scrapedName,
      description: scrapedDesc,
      features: scrapedFeatures
    });

    if (!newProduct) {
      res.status(500).json({ message: 'Failed to save product to Supabase' });
      return;
    }

    res.status(200).json({
      message: 'Product scraped successfully',
      data: newProduct
    });
  } catch (error) {
    next(error);
  }
};
