
import React from 'react';
import { CameraIcon } from './icons';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <div className="inline-flex items-center gap-3 bg-gradient-to-r from-sky-500 to-indigo-500 p-3 rounded-full shadow-lg">
        <CameraIcon className="w-8 h-8 text-white" />
      </div>
      <h1 className="mt-4 text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-slate-200 to-slate-400 bg-clip-text text-transparent">
        AI Thumbnail Generator
      </h1>
      <p className="mt-3 text-lg text-slate-400 max-w-2xl mx-auto">
        Turn your video title and headshot into click-worthy YouTube thumbnails in seconds.
      </p>
    </header>
  );
};
