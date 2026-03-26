import express from 'express';
import cors from 'cors';
import { config } from './config/config';
import { errorHandler } from './middlewares/error.middleware';
import { logger } from './utils/logger';
import apiRoutes from './routes';

const app = express();

// Middlewares
const allowedOrigins = [config.frontendUrl, 'http://localhost:3000', 'https://ia-landing-page-generator.netlify.app'];
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  }
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Basic health check route
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API Routes
app.use('/api', apiRoutes);

// Error Handling Middleware (must be physical last middleware)
app.use(errorHandler);

// Start the server
app.listen(config.port, () => {
  logger.info(`Server is running in ${config.nodeEnv} mode on port ${config.port}`);
  logger.info(`Ready for frontend integration at ${config.frontendUrl}`);
});
