
import React, { useState, useRef, FormEvent } from 'react';
import { SparklesIcon, UploadIcon } from './icons';

interface ThumbnailFormProps {
  onGenerate: (title: string, headshotFile: File) => void;
  isLoading: boolean;
}

export const ThumbnailForm: React.FC<ThumbnailFormProps> = ({ onGenerate, isLoading }) => {
  const [title, setTitle] = useState<string>('');
  const [headshotFile, setHeadshotFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setHeadshotFile(file);
      setFileName(file.name);
    }
  };
  
  const handleFileButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (title && headshotFile) {
      onGenerate(title, headshotFile);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-slate-300 mb-2">
          Video Title
        </label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g., My Epic Trip to Japan!"
          className="w-full bg-slate-700/50 border border-slate-600 rounded-lg px-4 py-3 text-white placeholder-slate-400 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200"
          required
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-slate-300 mb-2">
          Your Headshot
        </label>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept="image/png, image/jpeg, image/webp"
          required
        />
        <button
          type="button"
          onClick={handleFileButtonClick}
          className="w-full flex items-center justify-center gap-3 bg-slate-700/50 border-2 border-dashed border-slate-600 rounded-lg px-4 py-3 text-slate-400 hover:border-slate-500 hover:text-slate-300 transition duration-200"
        >
          <UploadIcon className="w-5 h-5" />
          <span>{fileName || 'Click to upload an image'}</span>
        </button>
         <p className="text-xs text-slate-500 mt-2">PNG, JPG, or WEBP. Transparent background works best!</p>
      </div>

      <button
        type="submit"
        disabled={isLoading || !title || !headshotFile}
        className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-sky-500 to-indigo-600 text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:from-sky-600 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Generating...
          </>
        ) : (
          <>
            <SparklesIcon className="w-5 h-5" />
            Generate Thumbnails
          </>
        )}
      </button>
    </form>
  );
};
