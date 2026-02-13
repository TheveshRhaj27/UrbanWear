import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ProductGrid } from '@/components/product/ProductGrid';
import { getNewProducts } from '@/data/products';

export const NewArrivals: React.FC = () => {
  const products = getNewProducts();

  return (
    <section className="py-20 bg-background">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
          <div>
            <span className="text-accent text-sm font-bold uppercase tracking-widest mb-2 block">
              Just Dropped
            </span>
            <h2 className="section-title mb-4">New Arrivals</h2>
            <p className="section-subtitle max-w-md">
              Fresh styles straight from our latest collection
            </p>
          </div>
          <Link
            to="/products?filter=new"
            className="nav-link mt-4 md:mt-0 flex items-center gap-2"
          >
            Shop All New
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <ProductGrid products={products} columns={4} />
      </div>
    </section>
  );
};
