import React, { useState } from 'react';
import { ArrowLeft, Globe, CheckCircle, Loader2, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { FileUpload } from '@/components/FileUpload';
import type { UploadedFile, AdminSubmission } from '@/types';

export default function AdminPanel() {
  const [uploadedFiles, setUploadedFiles] = useState<UploadedFile[]>([]);
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [urlError, setUrlError] = useState('');
  const { toast } = useToast();

  const validateUrl = (url: string): boolean => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleUrlChange = (value: string) => {
    setWebsiteUrl(value);
    if (urlError && value) {
      if (validateUrl(value)) {
        setUrlError('');
      }
    }
  };

  const handleSubmit = async () => {
    // Validation
    if (uploadedFiles.length === 0 && !websiteUrl) {
      toast({
        variant: "destructive",
        title: "Validation Error",
        description: "Please upload at least one document or provide a website URL."
      });
      return;
    }

    if (websiteUrl && !validateUrl(websiteUrl)) {
      setUrlError('Please enter a valid URL (e.g., https://example.com)');
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      const submission: AdminSubmission = {
        documents: uploadedFiles,
        websiteUrl: websiteUrl || undefined
      };

      // In a real app, this would be sent to your backend
      console.log('Submission:', submission);

      toast({
        title: "Success!",
        description: "Documents and website URL have been processed successfully."
      });

      // Reset form
      setUploadedFiles([]);
      setWebsiteUrl('');
      
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Submission Failed",
        description: "An error occurred while processing your submission. Please try again."
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const hasContent = uploadedFiles.length > 0 || websiteUrl;

  return (
    <div className="min-h-screen bg-gradient-hero">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link 
            to="/" 
            className="inline-flex items-center text-white/80 hover:text-white transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Chat
          </Link>
          
          <div className="text-center">
            <h1 className="text-4xl font-bold text-white mb-4">Admin Panel</h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Upload documents and configure website sources for the AI assistant
            </p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* File Upload Section */}
          <div className="fade-in">
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-white mb-2">Document Upload</h2>
              <p className="text-white/70">
                Upload PDF and text files that the AI will use to answer questions
              </p>
            </div>
            
            <FileUpload
              uploadedFiles={uploadedFiles}
              onFilesChange={setUploadedFiles}
            />
          </div>

          {/* Website URL Section */}
          <div className="slide-up" style={{ animationDelay: '0.2s' }}>
            <Card className="glass-card">
              <div className="p-6">
                <div className="mb-6">
                  <h2 className="text-2xl font-semibold mb-2">Website Integration</h2>
                  <p className="text-muted-foreground">
                    Provide a website URL for the AI to analyze and reference
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="website-url" className="text-base font-medium">
                      Website URL
                    </Label>
                    <div className="relative mt-2">
                      <Globe className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                      <Input
                        id="website-url"
                        type="url"
                        placeholder="https://example.com"
                        value={websiteUrl}
                        onChange={(e) => handleUrlChange(e.target.value)}
                        className={`pl-10 ${urlError ? 'border-destructive focus:border-destructive' : ''}`}
                      />
                    </div>
                    {urlError && (
                      <div className="flex items-center mt-2 text-sm text-destructive">
                        <AlertTriangle className="w-4 h-4 mr-1" />
                        {urlError}
                      </div>
                    )}
                  </div>

                  {websiteUrl && !urlError && validateUrl(websiteUrl) && (
                    <div className="flex items-center text-sm text-success fade-in">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Valid URL format
                    </div>
                  )}
                </div>
              </div>
            </Card>
          </div>

          {/* Submit Section */}
          <div className="slide-up" style={{ animationDelay: '0.4s' }}>
            <Card className="glass-card">
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold mb-2">Ready to Submit</h3>
                    <p className="text-muted-foreground">
                      {uploadedFiles.length > 0 && (
                        <span className="mr-4">
                          📄 {uploadedFiles.length} document(s) uploaded
                        </span>
                      )}
                      {websiteUrl && (
                        <span>🌐 Website URL configured</span>
                      )}
                      {!hasContent && (
                        <span>Please upload documents or add a website URL</span>
                      )}
                    </p>
                  </div>
                  
                  <Button
                    onClick={handleSubmit}
                    disabled={!hasContent || isSubmitting}
                    size="lg"
                    className="min-w-[120px] hover:shadow-glow transition-all duration-200"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Submit
                      </>
                    )}
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}