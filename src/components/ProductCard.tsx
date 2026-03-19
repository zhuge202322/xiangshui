'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Play } from 'lucide-react';
import { Product } from '@/lib/products';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [imgSrc, setImgSrc] = useState(product.images.length > 0 ? product.images[0] : '/tu.jpg');

  return (
    <Link href={`/product/${product.id}`} className="group block h-full">
      <div className="border rounded-lg overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow h-full flex flex-col relative">
        <div className="relative aspect-square bg-gray-100">
          <Image
            src={imgSrc}
            alt={product.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            onError={() => setImgSrc('/tu.jpg')}
          />
          {product.video && (
            <div className="absolute top-2 right-2 bg-black/60 p-1.5 rounded-full backdrop-blur-sm">
              <Play className="w-3 h-3 text-white fill-white" />
            </div>
          )}
        </div>
        <div className="p-4 flex flex-col flex-grow">
          <h3 className="font-semibold text-gray-900 line-clamp-2" title={product.title}>
            {product.title}
          </h3>
          <p className="text-xs text-gray-500 mt-1 uppercase tracking-wide">{product.category}</p>
          <div className="mt-auto pt-4 flex items-center text-black font-medium text-sm group-hover:underline">
            View Details <ArrowRight className="w-4 h-4 ml-1" />
          </div>
        </div>
      </div>
    </Link>
  );
}
