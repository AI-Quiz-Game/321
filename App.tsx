
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ThumbnailForm } from './components/ThumbnailForm';
import { ThumbnailGallery } from './components/ThumbnailGallery';
import { generateThumbnails } from './services/geminiService';
import { fileToBase64 } from './utils/fileUtils';
import type { GeneratedThumbnail } from './types';

const App: React.FC = () => {
  const [thumbnails, setThumbnails] = useState<GeneratedThumbnail[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async (title: string, headshotFile: File) => {
    if (!title || !headshotFile) {
      setError("Please provide both a title and a headshot.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setThumbnails([]);

    try {
      const { base64, mimeType } = await fileToBase64(headshotFile);
      const generated = await generateThumbnails(title, base64, mimeType);
      setThumbnails(generated);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "An unknown error occurred. Please check the console.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 font-sans text-white">
      <div className="container mx-auto px-4 py-8">
        <Header />
        <main className="mt-8">
          <div className="max-w-2xl mx-auto bg-slate-800/50 rounded-2xl shadow-lg p-6 md:p-8 border border-slate-700">
            <ThumbnailForm onGenerate={handleGenerate} isLoading={isLoading} />
          </div>
          <div className="mt-12">
            <ThumbnailGallery thumbnails={thumbnails} isLoading={isLoading} error={error} />
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
