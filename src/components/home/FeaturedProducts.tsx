import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ProductGrid } from '@/components/product/ProductGrid';
import { getFeaturedProducts } from '@/data/products';

export const FeaturedProducts: React.FC = () => {
  const products = getFeaturedProducts();

  return (
    <section className="py-20 bg-secondary">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
          <div>
            <h2 className="section-title mb-4">Featured Picks</h2>
            <p className="section-subtitle max-w-md">
              Our most-loved pieces, curated for maximum impact
            </p>
          </div>
          <Link
            to="/products?filter=featured"
            className="nav-link mt-4 md:mt-0 flex items-center gap-2"
          >
            View All Featured
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <ProductGrid products={products} columns={4} />
      </div>
    </section>
  );
};
