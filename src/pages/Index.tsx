import React from 'react';
import { Layout } from '@/components/layout/Layout';
import HeroSection from "@/components/home/HeroSection";
import { MarqueeSection } from '@/components/home/MarqueeSection';
import { CategoriesSection } from '@/components/home/CategoriesSection';
import { FeaturedProducts } from '@/components/home/FeaturedProducts';
import { BrandStory } from '@/components/home/BrandStory';
import { NewArrivals } from '@/components/home/NewArrivals';

const Index: React.FC = () => {
  return (
    <Layout>
      <HeroSection />
      <MarqueeSection />
      <CategoriesSection />
      <FeaturedProducts />
      <BrandStory />
      <NewArrivals />
    </Layout>
  );
};

export default Index;
