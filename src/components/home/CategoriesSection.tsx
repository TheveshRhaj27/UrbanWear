import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const categories = [
  {
    name: 'Men',
    description: 'Street-ready essentials',
    image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600&q=80',
    href: '/products?category=men',
  },
  {
    name: 'Women',
    description: 'Bold & confident',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&q=80',
    href: '/products?category=women',
  },
  {
    name: 'Sneakers',
    description: 'Step up your game',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&q=80',
    href: '/products?category=sneakers',
  },
  {
    name: 'Accessories',
    description: 'Complete the look',
    image: 'https://images.unsplash.com/photo-1523779105320-d1cd346ff52b?w=600&q=80',
    href: '/products?category=accessories',
  },
];

export const CategoriesSection: React.FC = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12">
          <div>
            <h2 className="section-title mb-4">Shop by Category</h2>
            <p className="section-subtitle max-w-md">
              Explore our curated collections designed for the urban lifestyle
            </p>
          </div>
          <Link
            to="/products"
            className="nav-link mt-4 md:mt-0 flex items-center gap-2"
          >
            View All
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <Link
              key={category.name}
              to={category.href}
              className="group relative aspect-[3/4] overflow-hidden animate-fade-up"
              style={{ animationDelay: `₹{index * 0.1}s` }}
            >
              <img
                src={category.image}
                alt={category.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
              
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <h3 className="font-display text-2xl md:text-3xl font-bold text-primary-foreground mb-1">
                  {category.name}
                </h3>
                <p className="text-sm text-primary-foreground/70 mb-4">
                  {category.description}
                </p>
                <div className="flex items-center gap-2 text-accent text-sm font-medium opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  Shop Now
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
