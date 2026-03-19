'use client';

import { useState } from 'react';
import Image from 'next/image';
import { clsx } from 'clsx';
import { Play, Video } from 'lucide-react';

interface ProductGalleryProps {
  images: string[];
  video?: string;
  title: string;
  children?: React.ReactNode;
}

export default function ProductGallery({ images, video, title, children }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());

  // Combine video and images into a unified list
  const mediaItems = [
    ...(video ? [{ type: 'video' as const, src: video }] : []),
    ...(images && images.length > 0 ? images.map(src => ({ type: 'image' as const, src })) : [])
  ];
  
  // Fallback if nothing
  if (mediaItems.length === 0) {
      mediaItems.push({ type: 'image' as const, src: '/tu.jpg' });
  }

  const currentItem = mediaItems[selectedIndex] || mediaItems[0];

  const handleImageError = (src: string) => {
    setFailedImages(prev => {
      const newSet = new Set(prev);
      newSet.add(src);
      return newSet;
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
      {/* Main Display Area - Left Side (Large) */}
      <div className="lg:col-span-8 relative">
        <div className="relative aspect-square w-full bg-gray-50 rounded-sm overflow-hidden border border-gray-100">
          {currentItem.type === 'video' ? (
            <video 
              src={currentItem.src} 
              className="w-full h-full object-contain" 
              controls 
              autoPlay={false}
              muted={false} 
              loop 
              poster={images && images.length > 0 ? (failedImages.has(images[0]) ? '/tu.jpg' : images[0]) : undefined} 
            />
          ) : (
            <div className="relative w-full h-full">
                <Image
                src={failedImages.has(currentItem.src) ? '/tu.jpg' : currentItem.src}
                alt={`${title} - View ${selectedIndex + 1}`}
                fill
                className="object-contain"
                priority={selectedIndex === 0}
                sizes="(max-width: 1024px) 100vw, 60vw"
                onError={() => handleImageError(currentItem.src)}
                />
            </div>
          )}
          
          {/* Item Counter Badge */}
          <div className="absolute bottom-4 right-4 bg-black/50 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm z-10 pointer-events-none">
            {selectedIndex + 1}/{mediaItems.length}
          </div>
        </div>
      </div>

      {/* Thumbnails - Right Side (Grid) */}
      <div className="lg:col-span-4 flex flex-col gap-6">
        <div className="grid grid-cols-4 gap-2 max-h-[600px] overflow-y-auto pr-1">
          {mediaItems.map((item, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedIndex(idx)}
              className={clsx(
                "relative aspect-square w-full bg-gray-50 rounded-sm overflow-hidden border-2 transition-all group",
                selectedIndex === idx 
                  ? "border-black ring-1 ring-black" 
                  : "border-transparent hover:border-gray-300"
              )}
            >
              {item.type === 'video' ? (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gray-100 text-gray-500 group-hover:text-black relative">
                    <Video className="w-8 h-8 opacity-50" />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/20 transition-colors">
                        <Play className="w-6 h-6 text-white fill-white drop-shadow-md" />
                    </div>
                </div>
              ) : (
                <Image
                  src={failedImages.has(item.src) ? '/tu.jpg' : item.src}
                  alt={`Thumbnail ${idx + 1}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 25vw, 15vw"
                  onError={() => handleImageError(item.src)}
                />
              )}
            </button>
          ))}
        </div>
        
        {/* Injected Content (Description etc) */}
        {children && (
            <div className="mt-2">
                {children}
            </div>
        )}
      </div>
    </div>
  );
}
