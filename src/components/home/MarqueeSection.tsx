import React from 'react';

const marqueeItems = [
  'FREE SHIPPING OVER ₹150',
  'NEW DROPS EVERY WEEK',
  'EASY RETURNS',
  'EXCLUSIVE MEMBER PERKS',
  'SUSTAINABLE FASHION',
  'PREMIUM QUALITY',
];

export const MarqueeSection: React.FC = () => {
  return (
    <section className="py-4 bg-accent overflow-hidden">
      <div className="flex whitespace-nowrap">
        <div className="animate-marquee flex items-center">
          {marqueeItems.map((item, index) => (
            <span
              key={index}
              className="mx-8 text-accent-foreground font-display text-sm md:text-base font-semibold tracking-widest"
            >
              {item} <span className="mx-4">★</span>
            </span>
          ))}
        </div>
        <div className="animate-marquee flex items-center" aria-hidden>
          {marqueeItems.map((item, index) => (
            <span
              key={index}
              className="mx-8 text-accent-foreground font-display text-sm md:text-base font-semibold tracking-widest"
            >
              {item} <span className="mx-4">★</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
