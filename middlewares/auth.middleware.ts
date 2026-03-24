import { NextFunction, Request, Response } from 'express';

// Mock authentication middleware
export const authMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  const token = req.headers.authorization;

  // For testing purposes, we loosely check for a Bearer token
  if (!token || !token.startsWith('Bearer ')) {
     res.status(401).json({ message: 'Unauthorized: No token provided' });
     return;
  }

  // In a real app, verify the JWT here.
  // For now, we'll mock a user payload.
  (req as any).user = {
    id: 'mock-user-123',
    email: 'test@example.com',
    plan: 'pro' // mock value
  };

  next();
};
