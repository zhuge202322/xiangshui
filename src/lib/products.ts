
import productsData from '@/data/products.json';

export type Product = {
  id: string;
  category: string;
  title: string;
  description: string;
  images: string[];
  video: string;
  originalUrl: string;
};

export const products = productsData as unknown as Product[];

export const categories = Array.from(new Set(products.map(p => p.category))).sort();

export function getProductById(id: string) {
  return products.find(p => p.id === id);
}

export function getProductsByCategory(category: string) {
  if (category === 'All') return products;
  return products.filter(p => p.category === category);
}

export function searchProducts(query: string) {
  const lowerQuery = query.toLowerCase();
  return products.filter(p => 
    p.title.toLowerCase().includes(lowerQuery) || 
    p.description.toLowerCase().includes(lowerQuery) ||
    p.category.toLowerCase().includes(lowerQuery)
  );
}
