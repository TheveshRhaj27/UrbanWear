import React, { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Filter, Grid, LayoutGrid, ChevronDown } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { ProductGrid } from "@/components/product/ProductGrid";
import { products } from "@/data/products";
import { cn } from "@/lib/utils";

const categories = [
  { value: "all", label: "All Products" },
  { value: "men", label: "Men" },
  { value: "women", label: "Women" },
  { value: "sneakers", label: "Sneakers" },
  { value: "accessories", label: "Accessories" },
];

const sortOptions = [
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "popular", label: "Most Popular" },
];

const priceRanges = [
  { value: "all", label: "All Prices" },
  { value: "0-50", label: "Under ₹50" },
  { value: "50-100", label: "₹50 - ₹100" },
  { value: "100-200", label: "₹100 - ₹200" },
  { value: "200+", label: "₹200+" },
];

const Products: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [gridSize, setGridSize] = useState<3 | 4>(4);

  const category = searchParams.get("category") || "all";
  const sort = searchParams.get("sort") || "newest";
  const priceRange = searchParams.get("price") || "all";
  const filter = searchParams.get("filter");

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (category !== "all") {
      result = result.filter((p) => p.category === category);
    }

    if (filter === "new") {
      result = result.filter((p) => p.isNew);
    } else if (filter === "featured") {
      result = result.filter((p) => p.isFeatured);
    } else if (filter === "sale") {
      result = result.filter((p) => p.originalPrice);
    }

    if (priceRange !== "all") {
      const [min, max] = priceRange.split("-").map(Number);
      if (max) {
        result = result.filter((p) => p.price >= min && p.price <= max);
      } else {
        result = result.filter((p) => p.price >= 200);
      }
    }

    switch (sort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "popular":
        result.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      default:
        break;
    }

    return result;
  }, [category, sort, priceRange, filter]);

  const updateParams = (key: string, value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value === "all" || value === "newest") {
      newParams.delete(key);
    } else {
      newParams.set(key, value);
    }
    setSearchParams(newParams);
  };

  const getPageTitle = () => {
    if (filter === "new") return "New Arrivals";
    if (filter === "featured") return "Featured";
    if (filter === "sale") return "Sale";
    if (category !== "all") {
      const cat = categories.find((c) => c.value === category);
      return cat?.label || "Products";
    }
    return "All Products";
  };

  return (
    <Layout>
      <div className="container py-8">

        {/* Page Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-semibold mb-2">
            {getPageTitle()}
          </h1>
          <p className="text-muted-foreground text-sm">
            {filteredProducts.length} product
            {filteredProducts.length !== 1 ? "s" : ""}
          </p>
        </div>

        {/* Filter & Sort Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-6 border-b border-border">

          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center gap-2 px-4 py-2 border border-border text-sm"
            >
              <Filter size={16} />
              Filters
            </button>

            <div className="hidden md:flex gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => updateParams("category", cat.value)}
                  className={cn(
                    "px-4 py-2 text-sm border",
                    category === cat.value
                      ? "bg-primary text-primary-foreground"
                      : "bg-background"
                  )}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <select
                value={sort}
                onChange={(e) => updateParams("sort", e.target.value)}
                className="border border-border px-4 py-2 text-sm appearance-none focus:outline-none"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 pointer-events-none" />
            </div>

            <div className="hidden sm:flex border border-border">
              <button
                onClick={() => setGridSize(3)}
                className={cn(
                  "p-2",
                  gridSize === 3 ? "bg-primary text-primary-foreground" : ""
                )}
              >
                <Grid size={16} />
              </button>
              <button
                onClick={() => setGridSize(4)}
                className={cn(
                  "p-2",
                  gridSize === 4 ? "bg-primary text-primary-foreground" : ""
                )}
              >
                <LayoutGrid size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* Filter Panel */}
        {isFilterOpen && (
          <div className="mb-8 p-6 border border-border">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">

              <div>
                <h4 className="text-sm font-semibold mb-4">Price</h4>
                <div className="space-y-2">
                  {priceRanges.map((range) => (
                    <button
                      key={range.value}
                      onClick={() => updateParams("price", range.value)}
                      className="block w-full text-left text-sm"
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-sm font-semibold mb-4">Quick Filters</h4>
                <div className="space-y-2">
                  <button onClick={() => updateParams("filter", "new")} className="block text-sm">
                    New Arrivals
                  </button>
                  <button onClick={() => updateParams("filter", "sale")} className="block text-sm">
                    On Sale
                  </button>
                  <button onClick={() => updateParams("filter", "featured")} className="block text-sm">
                    Featured
                  </button>
                </div>
              </div>
            </div>

            <button
              onClick={() => setSearchParams(new URLSearchParams())}
              className="mt-6 text-sm underline"
            >
              Clear all filters
            </button>
          </div>
        )}

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <ProductGrid products={filteredProducts} columns={gridSize} />
        ) : (
          <div className="py-20 text-center">
            <p className="text-lg mb-4">No products found</p>
            <button
              onClick={() => setSearchParams(new URLSearchParams())}
              className="px-6 py-3 border border-border"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default Products;
