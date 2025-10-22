'use client';

import { useState, useRef, useCallback } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Upload, File, X, CheckCircle, AlertCircle, FileText, Image, Video, Music } from 'lucide-react';

interface FileUploadProps {
  onFileSelect: (files: File[]) => void;
  maxFiles?: number;
  maxSize?: number; // in MB
  acceptedTypes?: string[];
  className?: string;
}

interface UploadedFile {
  file: File;
  id: string;
  name: string;
  size: number;
  type: string;
  status: 'uploading' | 'completed' | 'error';
  progress: number;
}

export function FileUpload({ 
  onFileSelect, 
  maxFiles = 5, 
  maxSize = 10, 
  acceptedTypes = ['.pdf', '.doc', '.docx', '.txt', '.jpg', '.jpeg', '.png', '.gif', '.zip', '.rar'],
  className = '' 
}: FileUploadProps) {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const getFileIcon = (type: string) => {
    if (type.startsWith('image/')) return <Image className="w-6 h-6 text-blue-500" alt="Image file" />;
    if (type.startsWith('video/')) return <Video className="w-6 h-6 text-purple-500" alt="Video file" />;
    if (type.startsWith('audio/')) return <Music className="w-6 h-6 text-green-500" alt="Audio file" />;
    return <FileText className="w-6 h-6 text-orange-500" alt="Document file" />;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const validateFile = (file: File): string | null => {
    if (file.size > maxSize * 1024 * 1024) {
      return `File size exceeds ${maxSize}MB limit`;
    }
    
    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
    if (!acceptedTypes.includes(fileExtension)) {
      return `File type ${fileExtension} is not supported`;
    }
    
    return null;
  };

  const handleFileSelect = (newFiles: FileList) => {
    const validFiles: File[] = [];
    const errors: string[] = [];

    Array.from(newFiles).forEach(file => {
      const error = validateFile(file);
      if (error) {
        errors.push(`${file.name}: ${error}`);
      } else {
        validFiles.push(file);
      }
    });

    if (errors.length > 0) {
      alert('Some files could not be uploaded:\n' + errors.join('\n'));
    }

    if (validFiles.length > 0) {
      const updatedFiles = [...files];
      
      validFiles.forEach(file => {
        const fileId = Date.now().toString() + Math.random().toString(36);
        updatedFiles.push({
          file,
          id: fileId,
          name: file.name,
          size: file.size,
          type: file.type,
          status: 'uploading' as const,
          progress: 0
        });
      });

      setFiles(updatedFiles);
      onFileSelect(validFiles);
      
      // Simulate upload progress
      updatedFiles.forEach((uploadedFile, index) => {
        simulateUpload(uploadedFile.id, index);
      });
    }
  };

  const simulateUpload = (fileId: string, delay: number) => {
    setTimeout(() => {
      setFiles(prev => prev.map(file => {
        if (file.id === fileId) {
          const interval = setInterval(() => {
            setFiles(prevFiles => prevFiles.map(f => {
              if (f.id === fileId) {
                const newProgress = Math.min(f.progress + Math.random() * 20, 100);
                if (newProgress >= 100) {
                  clearInterval(interval);
                  return { ...f, progress: 100, status: 'completed' as const };
                }
                return { ...f, progress: newProgress };
              }
              return f;
            }));
          }, 200);
          return file;
        }
        return file;
      }));
    }, delay * 100);
  };

  const removeFile = (fileId: string) => {
    const updatedFiles = files.filter(file => file.id !== fileId);
    setFiles(updatedFiles);
    onFileSelect(updatedFiles.map(f => f.file));
  };

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileSelect(e.dataTransfer.files);
    }
  }, []);

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className={`space-y-4 ${className}`}>
      {/* File Upload Area */}
      <Card 
        className={`modern-card border-0 shadow-lg cursor-pointer transition-all duration-300 ${
          isDragOver ? 'ring-2 ring-primary/50 bg-primary/5' : ''
        }`}
        onClick={openFileDialog}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
      >
        <CardContent className="p-6 text-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-chart-2/10 rounded-full flex items-center justify-center modern-shadow">
              <Upload className="w-8 h-8 text-primary" />
            </div>
            
            <div className="space-y-2">
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                Upload Your Assignment Files
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Drag and drop files here, or click to browse
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-500">
                Max {maxFiles} files, {maxSize}MB each. Supported: {acceptedTypes.join(', ')}
              </p>
            </div>
            
            <Button className="modern-button bg-gradient-to-r from-primary to-chart-2 hover:from-primary/90 hover:to-chart-2/90 text-white border-0 shadow-md">
              <Upload className="w-4 h-4 mr-2" />
              Choose Files
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept={acceptedTypes.join(',')}
        onChange={(e) => e.target.files && handleFileSelect(e.target.files)}
        className="hidden"
      />

      {/* Uploaded Files List */}
      {files.length > 0 && (
        <Card className="modern-card border-0 shadow-lg">
          <CardContent className="p-4">
            <h4 className="font-medium text-slate-900 dark:text-slate-100 mb-4">
              Uploaded Files ({files.length}/{maxFiles})
            </h4>
            
            <div className="space-y-3">
              {files.map((file) => (
                <div key={file.id} className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                  <div className="flex-shrink-0">
                    {getFileIcon(file.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">
                        {file.name}
                      </p>
                      <div className="flex items-center gap-2">
                        <Badge 
                          variant={file.status === 'completed' ? 'default' : file.status === 'error' ? 'destructive' : 'secondary'}
                          className="text-xs"
                        >
                          {file.status === 'completed' ? (
                            <CheckCircle className="w-3 h-3 mr-1" />
                          ) : file.status === 'error' ? (
                            <AlertCircle className="w-3 h-3 mr-1" />
                          ) : null}
                          {file.status === 'completed' ? 'Uploaded' : file.status === 'error' ? 'Error' : 'Uploading'}
                        </Badge>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeFile(file.id)}
                          className="h-6 w-6 p-0 hover:text-red-500"
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {formatFileSize(file.size)}
                      </span>
                      {file.status === 'uploading' && (
                        <div className="flex-1">
                          <Progress value={file.progress} className="h-1" />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}