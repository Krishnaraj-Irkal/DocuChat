import { Request, Response, NextFunction } from 'express';
import logger from '@utils/logger';
import { ApiResponseUtil } from '@utils/apiResponse';

export class AppError extends Error {
    statusCode: number;
    isOperational: boolean;

    constructor(message: string, statusCode: number = 500) {
        super(message);
        this.statusCode = statusCode;
        this.isOperational = true;
        Error.captureStackTrace(this, this.constructor);
    }
}

export const errorHandler = (
    err: Error | AppError,
    req: Request,
    res: Response,
    _next: NextFunction
) => {
    logger.error('Error occurred:', {
        message: err.message,
        stack: err.stack,
        url: req.url,
        method: req.method,
    });

    if (err instanceof AppError) {
        return ApiResponseUtil.error(res, err.message, err.statusCode);
    }

    // Default to 500 internal server error
    return ApiResponseUtil.internalError(res, 'Something went wrong!');
};

export const notFoundHandler = (req: Request, res: Response) => {
    return ApiResponseUtil.notFound(res, `Route ${req.url} not found`);
};