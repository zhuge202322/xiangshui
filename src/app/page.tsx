import { products, categories } from '@/lib/products';
import ProductList from '@/components/ProductList';
import Navbar from '@/components/Navbar';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="pt-20">
        <ProductList products={products} categories={categories} />
      </main>
    </div>
  );
}
