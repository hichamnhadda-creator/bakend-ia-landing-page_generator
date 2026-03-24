import { Request, Response, NextFunction } from 'express';
import { getUserById } from '../models/User';
import { logger } from '../utils/logger';

export const getUserPlan = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const userPayload = (req as any).user;

    if (!userPayload) {
      res.status(401).json({ message: 'Unauthorized' });
      return;
    }

    // Attempt to fetch from Supabase
    const user = await getUserById(userPayload.id);

    if (!user) {
       res.status(404).json({ message: 'User not found' });
       return;
    }

    logger.info(`Fetched plan details for user ${user.id}`);

    res.status(200).json({
      message: 'User plan fetched successfully',
      data: {
        id: user.id,
        name: user.name,
        email: user.email,
        plan: user.plan
      }
    });
  } catch (error) {
    next(error);
  }
};
