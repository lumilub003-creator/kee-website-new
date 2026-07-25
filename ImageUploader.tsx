import React, { useState, useRef } from 'react';
import {
  Upload,
  Image as ImageIcon,
  Trash2,
  RefreshCw,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Plus,
  ArrowLeft,
  ArrowRight,
  Eye
} from 'lucide-react';
import { uploadImageToStorage, deleteImageFromStorage } from '../lib/imageService';

interface SingleImageUploaderProps {
  value?: string;
  onChange: (url: string) => void;
  folder?: string;
  label?: string;
  required?: boolean;
  aspectRatioHint?: string;
}

export function SingleImageUploader({
  value,
  onChange,
  folder = 'general',
  label = 'Upload Image',
  required = false,
  aspectRatioHint,
}: SingleImageUploaderProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (file: File) => {
    if (!file) return;
    if (!file.type.match(/^image\/(jpeg|jpg|png|webp)$/i)) {
      setError('Supported formats: JPG, JPEG, PNG, WEBP');
      return;
    }

    setError(null);
    setIsUploading(true);
    setUploadProgress(0);
    setStatusMessage('Preparing upload...');

    try {
      const downloadUrl = await uploadImageToStorage(file, folder, (pct, msg) => {
        setUploadProgress(pct);
        setStatusMessage(msg);
      });

      onChange(downloadUrl);
      setIsUploading(false);
    } catch (err: any) {
      console.error('Upload failed:', err);
      setError(err?.message || 'Failed to upload image. Please try again.');
      setIsUploading(false);
    }
  };

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileChange(file);
    }
    if (e.target) e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileChange(file);
    }
  };

  const handleDelete = async () => {
    if (value) {
      await deleteImageFromStorage(value);
      onChange('');
    }
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-stone-300 text-xs font-medium">
          {label} {required && <span className="text-amber-500">*</span>}
          {aspectRatioHint && (
            <span className="text-stone-500 font-normal ml-2">({aspectRatioHint})</span>
          )}
        </label>
      )}

      {/* Image Preview or Upload Dropzone */}
      {value ? (
        <div className="relative group rounded-xl border border-stone-800 bg-[#1a1a1a] overflow-hidden p-2">
          <div className="relative aspect-[16/9] w-full rounded-lg overflow-hidden bg-stone-900 border border-stone-800/80">
            <img
              src={value}
              alt="Uploaded preview"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 p-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-3 py-1.5 bg-[#D4AF37] hover:bg-amber-400 text-black text-xs font-semibold rounded-md flex items-center gap-1.5 transition-all shadow-md active:scale-95"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Replace
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="px-3 py-1.5 bg-red-600/90 hover:bg-red-600 text-white text-xs font-semibold rounded-md flex items-center gap-1.5 transition-all shadow-md active:scale-95"
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete
              </button>
            </div>
          </div>

          <div className="mt-2 flex items-center justify-between text-[11px] text-stone-400 px-1">
            <span className="flex items-center gap-1 text-emerald-400">
              <CheckCircle2 className="w-3.5 h-3.5" /> Stored in Firebase Storage
            </span>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="text-[#D4AF37] hover:underline"
            >
              Change Image
            </button>
          </div>
        </div>
      ) : (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          onClick={() => !isUploading && fileInputRef.current?.click()}
          className={`relative border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-300 flex flex-col items-center justify-center gap-2.5 ${
            isDragging
              ? 'border-[#D4AF37] bg-amber-500/10'
              : 'border-stone-800 hover:border-stone-600 bg-[#1a1a1a]/80 hover:bg-[#1a1a1a]'
          } ${isUploading ? 'pointer-events-none opacity-90' : ''}`}
        >
          {isUploading ? (
            <div className="w-full space-y-3 py-2">
              <Loader2 className="w-8 h-8 text-[#D4AF37] animate-spin mx-auto" />
              <div className="space-y-1.5">
                <p className="text-xs text-stone-200 font-medium">{statusMessage}</p>
                <div className="w-full max-w-xs mx-auto bg-stone-800 rounded-full h-2 overflow-hidden border border-stone-700">
                  <div
                    className="bg-gradient-to-r from-amber-500 to-[#D4AF37] h-full transition-all duration-300"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
                <p className="text-[10px] text-stone-400">{uploadProgress}% complete</p>
              </div>
            </div>
          ) : (
            <>
              <div className="w-11 h-11 rounded-full bg-stone-800 border border-stone-700 flex items-center justify-center text-[#D4AF37]">
                <Upload className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-medium text-stone-200">
                  Click to upload or drag & drop image
                </p>
                <p className="text-[10px] text-stone-400 mt-0.5">
                  Direct from gallery or camera (JPG, PNG, WEBP up to 10MB)
                </p>
              </div>
              <button
                type="button"
                className="mt-1 px-4 py-1.5 bg-[#262626] hover:bg-stone-800 text-[#D4AF37] border border-stone-700 rounded-lg text-xs font-semibold transition-all"
              >
                Upload Image
              </button>
            </>
          )}
        </div>
      )}

      {error && (
        <p className="text-xs text-red-400 flex items-center gap-1">
          <AlertCircle className="w-3.5 h-3.5" /> {error}
        </p>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp"
        onChange={onInputChange}
        className="hidden"
      />
    </div>
  );
}

interface MultipleImageUploaderProps {
  values: string[];
  onChange: (urls: string[]) => void;
  folder?: string;
  label?: string;
}

export function MultipleImageUploader({
  values = [],
  onChange,
  folder = 'products',
  label = 'Product Gallery Images',
}: MultipleImageUploaderProps) {
  const [uploadingFiles, setUploadingFiles] = useState<{ id: string; name: string; progress: number; status: string }[]>([]);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleMultipleFiles = async (files: FileList | File[]) => {
    if (!files || files.length === 0) return;
    setError(null);

    const validFiles = Array.from(files).filter((file) =>
      file.type.match(/^image\/(jpeg|jpg|png|webp)$/i)
    );

    if (validFiles.length === 0) {
      setError('Please select valid image files (JPG, PNG, WEBP)');
      return;
    }

    const newUploadedUrls: string[] = [];

    for (let i = 0; i < validFiles.length; i++) {
      const file = validFiles[i];
      const uploadId = `${Date.now()}_${i}`;

      setUploadingFiles((prev) => [
        ...prev,
        { id: uploadId, name: file.name, progress: 0, status: 'Compressing...' },
      ]);

      try {
        const downloadUrl = await uploadImageToStorage(file, folder, (pct, msg) => {
          setUploadingFiles((prev) =>
            prev.map((item) => (item.id === uploadId ? { ...item, progress: pct, status: msg } : item))
          );
        });

        newUploadedUrls.push(downloadUrl);

        // Remove from uploading queue
        setUploadingFiles((prev) => prev.filter((item) => item.id !== uploadId));
      } catch (err: any) {
        console.error('Failed file upload:', err);
        setError(`Failed to upload ${file.name}`);
        setUploadingFiles((prev) => prev.filter((item) => item.id !== uploadId));
      }
    }

    if (newUploadedUrls.length > 0) {
      onChange([...values.filter((u) => u.trim() !== ''), ...newUploadedUrls]);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleMultipleFiles(e.target.files);
    }
    if (e.target) e.target.value = '';
  };

  const handleDeleteAt = async (index: number) => {
    const targetUrl = values[index];
    if (targetUrl) {
      await deleteImageFromStorage(targetUrl);
    }
    const updated = values.filter((_, i) => i !== index);
    onChange(updated);
  };

  const handleMove = (index: number, direction: 'left' | 'right') => {
    const newIndex = direction === 'left' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= values.length) return;
    const copy = [...values];
    const temp = copy[index];
    copy[index] = copy[newIndex];
    copy[newIndex] = temp;
    onChange(copy);
  };

  const handleReplaceAt = async (index: number, file: File) => {
    try {
      const uploadId = `replace_${Date.now()}`;
      setUploadingFiles((prev) => [
        ...prev,
        { id: uploadId, name: file.name, progress: 0, status: 'Replacing image...' },
      ]);

      const downloadUrl = await uploadImageToStorage(file, folder, (pct, msg) => {
        setUploadingFiles((prev) =>
          prev.map((item) => (item.id === uploadId ? { ...item, progress: pct, status: msg } : item))
        );
      });

      const copy = [...values];
      copy[index] = downloadUrl;
      onChange(copy);
      setUploadingFiles((prev) => prev.filter((item) => item.id !== uploadId));
    } catch (err) {
      console.error('Replace failed:', err);
      setError('Failed to replace image');
    }
  };

  return (
    <div className="space-y-3">
      {label && (
        <div className="flex items-center justify-between">
          <label className="block text-stone-300 text-xs font-medium">
            {label} ({values.length} uploaded)
          </label>
          <span className="text-[11px] text-amber-400/90 font-mono">
            First image is main cover photo
          </span>
        </div>
      )}

      {/* Grid of Image Thumbnails */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {values.map((url, idx) => (
          <div
            key={idx}
            className="relative group rounded-xl border border-stone-800 bg-[#1a1a1a] overflow-hidden p-1.5 flex flex-col justify-between"
          >
            <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-stone-900 border border-stone-800">
              <img
                src={url}
                alt={`Product image ${idx + 1}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              {idx === 0 && (
                <span className="absolute top-1.5 left-1.5 px-2 py-0.5 bg-amber-500/90 text-black text-[9px] font-bold uppercase rounded shadow-sm">
                  Main Cover
                </span>
              )}

              {/* Hover Actions */}
              <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1.5 p-2">
                <label className="px-2.5 py-1 bg-[#D4AF37] hover:bg-amber-400 text-black text-[10px] font-bold rounded cursor-pointer flex items-center gap-1 shadow">
                  <RefreshCw className="w-3 h-3" /> Replace
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleReplaceAt(idx, file);
                    }}
                    className="hidden"
                  />
                </label>

                <button
                  type="button"
                  onClick={() => handleDeleteAt(idx)}
                  className="px-2.5 py-1 bg-red-600 hover:bg-red-500 text-white text-[10px] font-bold rounded flex items-center gap-1 shadow"
                >
                  <Trash2 className="w-3 h-3" /> Remove
                </button>
              </div>
            </div>

            {/* Reorder Controls */}
            <div className="flex items-center justify-between mt-1.5 px-1">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => handleMove(idx, 'left')}
                className="p-1 text-stone-400 hover:text-white disabled:opacity-30 disabled:hover:text-stone-400"
                title="Move left"
              >
                <ArrowLeft className="w-3 h-3" />
              </button>
              <span className="text-[10px] text-stone-500 font-mono">#{idx + 1}</span>
              <button
                type="button"
                disabled={idx === values.length - 1}
                onClick={() => handleMove(idx, 'right')}
                className="p-1 text-stone-400 hover:text-white disabled:opacity-30 disabled:hover:text-stone-400"
                title="Move right"
              >
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}

        {/* Upload Button Card */}
        <div
          onClick={() => fileInputRef.current?.click()}
          className="aspect-square rounded-xl border-2 border-dashed border-stone-800 hover:border-stone-600 bg-[#1a1a1a]/80 hover:bg-[#1a1a1a] cursor-pointer transition-all flex flex-col items-center justify-center text-center p-3 gap-2"
        >
          <div className="w-9 h-9 rounded-full bg-stone-800 border border-stone-700 flex items-center justify-center text-[#D4AF37]">
            <Plus className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-stone-300">Add Images</p>
            <p className="text-[9px] text-stone-500 mt-0.5">Select multiple files</p>
          </div>
        </div>
      </div>

      {/* Progress indicators for pending uploads */}
      {uploadingFiles.length > 0 && (
        <div className="space-y-2 p-3 bg-stone-900 border border-stone-800 rounded-xl">
          <p className="text-xs text-amber-400 font-medium flex items-center gap-1.5">
            <Loader2 className="w-3.5 h-3.5 animate-spin" /> Uploading to Firebase Storage...
          </p>
          {uploadingFiles.map((item) => (
            <div key={item.id} className="space-y-1">
              <div className="flex justify-between text-[11px] text-stone-300">
                <span className="truncate max-w-[200px]">{item.name}</span>
                <span>{item.progress}%</span>
              </div>
              <div className="w-full bg-stone-800 rounded-full h-1.5 overflow-hidden">
                <div
                  className="bg-[#D4AF37] h-full transition-all duration-300"
                  style={{ width: `${item.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      {error && (
        <p className="text-xs text-red-400 flex items-center gap-1">
          <AlertCircle className="w-3.5 h-3.5" /> {error}
        </p>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp"
        multiple
        onChange={handleInputChange}
        className="hidden"
      />
    </div>
  );
}
