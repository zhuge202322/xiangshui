
import { products, getProductById } from '@/lib/products';
import { notFound } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import ProductGallery from '@/components/ProductGallery';
import ProductActions from '@/components/ProductActions';

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white text-black font-sans">
      <Navbar />
      <div className="container mx-auto px-4 lg:px-12 py-8">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-black mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Products
        </Link>
        
        <div className="max-w-[1400px] mx-auto">
          {/* Gallery Component Handles Layout: Main (Left) + Thumbnails/Desc (Right) */}
          <ProductGallery images={product.images} title={product.title} video={product.video}>
            {/* Title / Description - Injected below thumbnails */}
            <div className="mt-6 p-6 bg-gray-50 rounded-lg border border-gray-100">
              <h1 className="text-3xl font-bold mb-4 text-gray-900 tracking-tight leading-tight">{product.title}</h1>
              {product.description && (
                <p className="whitespace-pre-wrap mb-8 text-base text-gray-600 leading-relaxed">{product.description}</p>
              )}
              
              {/* Action Buttons */}
              <div className="pt-6 border-t border-gray-200">
                <ProductActions productName={product.title} />
              </div>
            </div>
          </ProductGallery>
        </div>
      </div>
    </div>
  );
}
