// TypeScript interfaces for the application

export interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  uploadedAt: Date;
  file: File;
}

export interface ChatMessage {
  id: string;
  content: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export interface AdminSubmission {
  documents: UploadedFile[];
  websiteUrl?: string;
}

export interface FileUploadError {
  message: string;
  type: 'size' | 'type' | 'general';
}

export interface ChatState {
  messages: ChatMessage[];
  isTyping: boolean;
  inputValue: string;
}