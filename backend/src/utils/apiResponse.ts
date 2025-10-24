import { Response } from 'express';
import { ApiResponse } from '../types/index';

export class ApiResponseUtil {
    static success<T>(res: Response, data: T, message: string = 'Success', statusCode: number = 200) {
        const response: ApiResponse<T> = {
            success: true,
            data,
            message,
        };
        return res.status(statusCode).json(response);
    }

    static error(res: Response, message: string = 'Error', statusCode: number = 500, errors?: any[]) {
        const response: ApiResponse = {
            success: false,
            message,
            error: message,
        };

        if (errors) {
            response.errors = errors;
        }

        return res.status(statusCode).json(response);
    }

    static badRequest(res: Response, message: string = 'Bad Request', errors?: any[]) {
        return this.error(res, message, 400, errors);
    }

    static unauthorized(res: Response, message: string = 'Unauthorized') {
        return this.error(res, message, 401);
    }

    static forbidden(res: Response, message: string = 'Forbidden') {
        return this.error(res, message, 403);
    }

    static notFound(res: Response, message: string = 'Not Found') {
        return this.error(res, message, 404);
    }

    static conflict(res: Response, message: string = 'Conflict') {
        return this.error(res, message, 409);
    }

    static internalError(res: Response, message: string = 'Internal Server Error') {
        return this.error(res, message, 500);
    }
}