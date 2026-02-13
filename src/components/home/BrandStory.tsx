import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const BrandStory: React.FC = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=500&q=80"
                    alt="Urban fashion"
                    className="h-full w-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="aspect-square overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=500&q=80"
                    alt="Street style"
                    className="h-full w-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
              <div className="pt-12 space-y-4">
                <div className="aspect-square overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500&q=80"
                    alt="Fashion detail"
                    className="h-full w-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=500&q=80"
                    alt="Streetwear"
                    className="h-full w-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:pl-12">
            <span className="text-accent text-sm font-bold uppercase tracking-widest mb-4 block">
              Our Story
            </span>
            <h2 className="section-title mb-6">
              Born in the Streets,
              <br />
              Made for the Bold
            </h2>
            <div className="space-y-4 text-muted-foreground mb-8">
              <p>
                UrbanWear started with a simple belief: fashion should be an expression 
                of individuality, not conformity. We create pieces that speak to those 
                who refuse to blend in.
              </p>
              <p>
                Every stitch, every design, every collection is crafted with the urban 
                explorer in mind. We source premium materials and work with independent 
                artists to bring you streetwear that's as unique as you are.
              </p>
              <p>
                From limited drops to everyday essentials, we're here to help you 
                define your style on your own terms.
              </p>
            </div>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 font-semibold uppercase tracking-wider hover:text-accent transition-colors group"
            >
              Learn More About Us
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
