
import React from 'react';
import type { GeneratedThumbnail } from '../types';
import { DownloadIcon, ImagePlaceholderIcon } from './icons';

interface ThumbnailGalleryProps {
  thumbnails: GeneratedThumbnail[];
  isLoading: boolean;
  error: string | null;
}

const ThumbnailCard: React.FC<{ thumbnail: GeneratedThumbnail }> = ({ thumbnail }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = thumbnail.imageUrl;
    link.download = `thumbnail-${thumbnail.id}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="group relative aspect-[16/9] bg-slate-800 rounded-lg overflow-hidden shadow-lg border border-slate-700">
      <img src={thumbnail.imageUrl} alt={thumbnail.altText} className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
        <button
          onClick={handleDownload}
          className="flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white font-semibold py-2 px-4 rounded-full hover:bg-white/30 transition-colors duration-200"
        >
          <DownloadIcon className="w-5 h-5" />
          Download
        </button>
      </div>
    </div>
  );
};

const SkeletonLoader: React.FC = () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-pulse">
        {Array.from({ length: 3 }).map((_, i) => (
             <div key={i} className="aspect-[16/9] bg-slate-700 rounded-lg"></div>
        ))}
    </div>
);


export const ThumbnailGallery: React.FC<ThumbnailGalleryProps> = ({ thumbnails, isLoading, error }) => {
  if (isLoading) {
    return <SkeletonLoader />;
  }

  if (error) {
    return (
      <div className="text-center py-10 px-6 bg-red-900/20 border border-red-500/30 rounded-lg">
        <h3 className="text-xl font-semibold text-red-400">An Error Occurred</h3>
        <p className="mt-2 text-red-300">{error}</p>
      </div>
    );
  }

  if (thumbnails.length === 0) {
    return (
      <div className="text-center py-20 px-6 bg-slate-800/50 border-2 border-dashed border-slate-700 rounded-lg">
        <ImagePlaceholderIcon className="w-16 h-16 mx-auto text-slate-600" />
        <h3 className="mt-4 text-xl font-semibold text-slate-400">Your Thumbnails Await</h3>
        <p className="mt-2 text-slate-500">Generated thumbnails will appear here once you're done.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {thumbnails.map((thumbnail) => (
        <ThumbnailCard key={thumbnail.id} thumbnail={thumbnail} />
      ))}
    </div>
  );
};
