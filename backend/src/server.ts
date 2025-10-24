import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import config from '@config/env';
import logger from '@utils/logger';
import { errorHandler, notFoundHandler } from '@middlewares/errorHandler';
import { requestLogger } from '@middlewares/requestLogger';

class Server {
    public app: Application;

    constructor() {
        this.app = express();
        this.configureMiddleware();
        this.configureRoutes();
        this.configureErrorHandling();
    }

    private configureMiddleware(): void {
        // Security middleware
        this.app.use(helmet());

        // CORS configuration
        this.app.use(cors({
            origin: config.corsOrigin,
            credentials: true,
        }));

        // Body parsing middleware
        this.app.use(express.json());
        this.app.use(express.urlencoded({ extended: true }));

        // Request logging
        this.app.use(requestLogger);

        // Rate limiting
        const limiter = rateLimit({
            windowMs: config.rateLimitWindowMs,
            max: config.rateLimitMaxRequests,
            message: 'Too many requests from this IP, please try again later.',
        });
        this.app.use('/api/', limiter);
    }

    private configureRoutes(): void {
        // Health check endpoint
        this.app.get('/health', (_req, res) => {
            res.status(200).json({
                success: true,
                message: 'Server is running',
                timestamp: new Date().toISOString(),
                environment: config.nodeEnv,
            });
        });

        // API routes will be added here
        // this.app.use('/api/auth', authRoutes);
        // this.app.use('/api/documents', documentRoutes);
        // this.app.use('/api/chat', chatRoutes);

        // Welcome route
        this.app.get('/', (_req, res) => {
            res.json({
                message: 'Welcome to DocuChat API',
                version: '1.0.0',
                endpoints: {
                    health: '/health',
                    api: '/api',
                },
            });
        });
    }

    private configureErrorHandling(): void {
        // 404 handler
        this.app.use(notFoundHandler);

        // Global error handler
        this.app.use(errorHandler);
    }

    public start(): void {
        this.app.listen(config.port, config.host, () => {
            logger.info(`🚀 Server started successfully`);
            logger.info(`📍 Running on: http://${config.host}:${config.port}`);
            logger.info(`🌍 Environment: ${config.nodeEnv}`);
            logger.info(`✅ Health check: http://${config.host}:${config.port}/health`);
        });
    }
}

// Initialize and start server
const server = new Server();
server.start();

export default server.app;