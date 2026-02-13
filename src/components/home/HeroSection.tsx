import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
export default function HeroSection() {
  return (
    <section
  className="relative h-[90vh] bg-cover bg-center flex items-center"
  style={{
    backgroundImage:
      "url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=80')",
  }}
>
  <div className="absolute inset-0 bg-background/50"></div>

  <div className="relative z-10 px-10">
    <h1 className="text-5xl md:text-6xl font-semibold text-foreground">
      URBANWEAR 2024
    </h1>

    <p className="mt-4 text-lg max-w-lg text-foreground/80">
      Minimal silhouettes. Elevated essentials. Designed for modern everyday wear.
    </p>

    <button className="mt-6 bg-primary text-primary-foreground px-6 py-3 rounded-md">
      Explore Collection
    </button>
  </div>
</section>

  );
}
