import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { ProductGrid } from '@/components/product/ProductGrid';
import { useWishlistContext } from '@/context/WishlistContext';
import { products } from '@/data/products';

const Wishlist: React.FC = () => {
  const { items, totalItems } = useWishlistContext();

  const wishlistProducts = products.filter(p => items.includes(p.id));

  if (wishlistProducts.length === 0) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <Heart className="h-16 w-16 mx-auto mb-6 text-muted-foreground" />
          <h1 className="section-title mb-4">Your Wishlist is Empty</h1>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Save your favorite items here to come back to them later. 
            Tap the heart icon on any product to add it to your wishlist.
          </p>
          <Link to="/products" className="btn-accent px-8 py-4 inline-flex items-center gap-2">
            Explore Products
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container py-8">
        <h1 className="section-title mb-2">Wishlist</h1>
        <p className="text-muted-foreground mb-8">
          {totalItems} item{totalItems !== 1 ? 's' : ''} saved
        </p>

        <ProductGrid products={wishlistProducts} columns={4} />
      </div>
    </Layout>
  );
};

export default Wishlist;
