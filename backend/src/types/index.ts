import { Request } from 'express';

// Extend Express Request to include user
export interface AuthRequest extends Request {
    user?: {
        id: string;
        email: string;
        name: string;
    };
    file?: Express.Multer.File;
}

// User types
export interface IUser {
    id: string;
    email: string;
    name: string;
    password: string;
    createdAt: Date;
    updatedAt: Date;
}

// Document types
export interface IDocument {
    id: string;
    userId: string;
    filename: string;
    originalName: string;
    filePath: string;
    fileSize: number;
    mimeType: string;
    pageCount: number;
    language?: string;
    summary?: string;
    tags?: string[];
    uploadedAt: Date;
}

// Message types
export interface IMessage {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    citations?: ICitation[];
    timestamp: Date;
}

export interface ICitation {
    pageNumber: number;
    text: string;
    confidence?: number;
}

// Conversation types
export interface IConversation {
    id: string;
    userId: string;
    documentId: string;
    title: string;
    messages: IMessage[];
    createdAt: Date;
    updatedAt: Date;
}

// API Response types
export interface ApiResponse<T = any> {
    success: boolean;
    data?: T;
    message?: string;
    error?: string;
    errors?: any[];  // Add this line
}

// Error types
export interface ApiError {
    statusCode: number;
    message: string;
    errors?: any[];
}