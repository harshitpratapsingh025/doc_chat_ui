import React, { useCallback, useState } from 'react';
import { Upload, File, X, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import type { UploadedFile, FileUploadError } from '@/types';

interface FileUploadProps {
  onFilesChange: (files: UploadedFile[]) => void;
  uploadedFiles: UploadedFile[];
}

const ACCEPTED_TYPES = ['.txt', '.pdf'];
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB

export const FileUpload: React.FC<FileUploadProps> = ({ onFilesChange, uploadedFiles }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const { toast } = useToast();

  const validateFile = (file: File): FileUploadError | null => {
    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
    
    if (!ACCEPTED_TYPES.includes(fileExtension)) {
      return {
        message: `File type not supported. Please upload ${ACCEPTED_TYPES.join(' or ')} files only.`,
        type: 'type'
      };
    }

    if (file.size > MAX_FILE_SIZE) {
      return {
        message: 'File size too large. Maximum size is 10MB.',
        type: 'size'
      };
    }

    return null;
  };

  const processFiles = useCallback(async (files: FileList) => {
    setIsUploading(true);
    const newFiles: UploadedFile[] = [];
    const errors: FileUploadError[] = [];

    Array.from(files).forEach((file) => {
      const error = validateFile(file);
      if (error) {
        errors.push(error);
      } else {
        const uploadedFile: UploadedFile = {
          id: crypto.randomUUID(),
          name: file.name,
          size: file.size,
          type: file.type,
          uploadedAt: new Date(),
          file: file
        };
        newFiles.push(uploadedFile);
      }
    });

    if (errors.length > 0) {
      errors.forEach(error => {
        toast({
          variant: "destructive",
          title: "Upload Error",
          description: error.message
        });
      });
    }

    if (newFiles.length > 0) {
      const allFiles = [...uploadedFiles, ...newFiles];
      onFilesChange(allFiles);
      
      toast({
        title: "Files Uploaded",
        description: `${newFiles.length} file(s) uploaded successfully.`
      });
    }

    setIsUploading(false);
  }, [onFilesChange, uploadedFiles, toast]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    if (e.dataTransfer.files) {
      processFiles(e.dataTransfer.files);
    }
  }, [processFiles]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      processFiles(e.target.files);
    }
  }, [processFiles]);

  const removeFile = useCallback((fileId: string) => {
    const updatedFiles = uploadedFiles.filter(file => file.id !== fileId);
    onFilesChange(updatedFiles);
    
    toast({
      title: "File Removed",
      description: "File has been removed from the upload list."
    });
  }, [uploadedFiles, onFilesChange, toast]);

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-6">
      {/* Upload Zone */}
      <Card className="glass-card">
        <div
          className={`upload-zone p-8 text-center transition-all duration-200 ${
            isDragOver ? 'drag-over scale-[1.02]' : ''
          }`}
          onDrop={handleDrop}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragOver(true);
          }}
          onDragLeave={() => setIsDragOver(false)}
        >
          <input
            type="file"
            id="file-upload"
            className="hidden"
            multiple
            accept={ACCEPTED_TYPES.join(',')}
            onChange={handleFileSelect}
          />
          
          <div className="flex flex-col items-center space-y-4">
            <div className={`p-4 rounded-full transition-all duration-200 ${
              isDragOver 
                ? 'bg-primary text-primary-foreground animate-bounce-gentle' 
                : 'bg-secondary text-secondary-foreground'
            }`}>
              <Upload className="w-8 h-8" />
            </div>
            
            <div className="space-y-2">
              <h3 className="text-lg font-semibold">
                {isDragOver ? 'Drop files here' : 'Upload Documents'}
              </h3>
              <p className="text-muted-foreground">
                Drag and drop files here, or click to browse
              </p>
              <p className="text-sm text-muted-foreground">
                Supports {ACCEPTED_TYPES.join(', ')} files up to 10MB
              </p>
            </div>

            <Button
              variant="outline"
              size="lg"
              onClick={() => document.getElementById('file-upload')?.click()}
              disabled={isUploading}
              className="hover:shadow-glow transition-all duration-200"
            >
              {isUploading ? (
                <>
                  <div className="animate-spin w-4 h-4 border-2 border-current border-t-transparent rounded-full mr-2" />
                  Uploading...
                </>
              ) : (
                <>
                  <Upload className="w-4 h-4 mr-2" />
                  Browse Files
                </>
              )}
            </Button>
          </div>
        </div>
      </Card>

      {/* Uploaded Files List */}
      {uploadedFiles.length > 0 && (
        <Card className="glass-card">
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Uploaded Files</h3>
              <div className="flex items-center text-sm text-muted-foreground">
                <CheckCircle className="w-4 h-4 mr-1 text-success" />
                {uploadedFiles.length} file(s) ready
              </div>
            </div>
            
            <div className="space-y-3">
              {uploadedFiles.map((file, index) => (
                <div
                  key={file.id}
                  className="flex items-center justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <File className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{file.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {formatFileSize(file.size)}
                      </p>
                    </div>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeFile(file.id)}
                    className="text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};