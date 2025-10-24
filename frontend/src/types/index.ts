// User types
export interface User {
    id: string;
    email: string;
    name: string;
    createdAt: string;
    avatar?: string;
}

export interface AuthResponse {
    user: User;
    token: string;
}

// Document types
export interface Document {
    id: string;
    userId: string;
    filename: string;
    originalName: string;
    fileSize: number;
    mimeType: string;
    pageCount: number;
    uploadedAt: string;
    language?: string;
    summary?: string;
    tags?: string[];
}

// Message types
export interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    timestamp: string;
    citations?: Citation[];
}

export interface Citation {
    pageNumber: number;
    text: string;
    confidence?: number;
}

// Conversation types
export interface Conversation {
    id: string;
    userId: string;
    documentId: string;
    title: string;
    messages: Message[];
    createdAt: string;
    updatedAt: string;
}

// API Response types
export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    error?: string;
    message?: string;
}

// Upload progress
export interface UploadProgress {
    loaded: number;
    total: number;
    percentage: number;
}