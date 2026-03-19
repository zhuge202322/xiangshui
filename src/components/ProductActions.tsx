
'use client';

import { Share2, MessageCircle } from 'lucide-react';

export default function ProductActions({ productName }: { productName: string }) {
  const whatsappUrl = `https://wa.me/8619109402934?text=I'm interested in ${encodeURIComponent(productName)}`;

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: productName,
          url: window.location.href,
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      // Fallback: Copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div className="flex gap-4 mt-2">
      <a 
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#128C7E] text-white px-8 py-3 rounded-lg font-semibold transition-all text-base shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
      >
        <MessageCircle className="w-5 h-5" />
        Consult Price
      </a>
      <button 
        onClick={handleShare}
        className="flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 px-6 py-3 rounded-lg font-medium transition-all text-base shadow-sm hover:shadow-md"
      >
        <Share2 className="w-5 h-5" />
        Share
      </button>
    </div>
  );
}
