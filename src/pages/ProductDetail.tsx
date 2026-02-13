import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Heart,
  Minus,
  Plus,
  Star,
  Truck,
  RotateCcw,
  Shield,
  ChevronRight,
} from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { ProductGrid } from "@/components/product/ProductGrid";
import { getProductBySlug, products } from "@/data/products";
import { useCartContext } from "@/context/CartContext";
import { useWishlistContext } from "@/context/WishlistContext";
import { formatCurrency } from "@/lib/formatCurrency";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const ProductDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug || "");
  const { addItem } = useCartContext();
  const { toggleItem, isInWishlist } = useWishlistContext();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <h1 className="text-3xl font-semibold mb-4">
            Product Not Found
          </h1>
          <Link to="/products" className="px-6 py-3 border">
            Continue Shopping
          </Link>
        </div>
      </Layout>
    );
  }

  const isWishlisted = isInWishlist(product.id);
  const stockKey =
    selectedSize && selectedColor
      ? `${selectedSize}-${selectedColor}`
      : "";
  const stockAvailable = stockKey
    ? product.stock[stockKey] || 0
    : 0;
  const canAddToCart =
    selectedSize && selectedColor && stockAvailable > 0;

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) /
          product.originalPrice) *
          100
      )
    : 0;

  const handleAddToCart = () => {
    if (!canAddToCart) {
      toast.error("Please select size and color");
      return;
    }
    addItem(product, selectedSize, selectedColor, quantity);
    toast.success("Added to cart");
  };

  const relatedProducts = products
    .filter(
      (p) =>
        p.category === product.category &&
        p.id !== product.id
    )
    .slice(0, 4);

  return (
    <Layout>
      <div className="container py-8">

        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Link to="/">Home</Link>
            <ChevronRight size={14} />
            <Link to="/products">Products</Link>
            <ChevronRight size={14} />
            <span className="capitalize">
              {product.category}
            </span>
          </div>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Images */}
          <div>
            <div className="aspect-[3/4] bg-muted overflow-hidden">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex gap-4 mt-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={cn(
                    "w-20 h-24 border",
                    selectedImage === index
                      ? "border-foreground"
                      : "border-border"
                  )}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>

            <h1 className="text-3xl font-semibold mb-4">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className={
                    i < Math.floor(product.rating)
                      ? "fill-primary text-primary"
                      : "text-muted-foreground"
                  }
                />
              ))}
              <span className="text-sm text-muted-foreground">
                ({product.reviewCount} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-4 mb-6">
              <span className="text-2xl font-bold">
                {formatCurrency(product.price)}
              </span>
              {product.originalPrice && (
                <span className="line-through text-muted-foreground">
                  {formatCurrency(product.originalPrice)}
                </span>
              )}
              {discount > 0 && (
                <span className="text-sm text-destructive">
                  -{discount}%
                </span>
              )}
            </div>

            <p className="text-muted-foreground mb-8">
              {product.description}
            </p>

            {/* Color */}
            <div className="mb-6">
              <p className="font-medium mb-2">Color</p>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() =>
                      setSelectedColor(color.name)
                    }
                    className={cn(
                      "w-8 h-8 rounded-full border",
                      selectedColor === color.name
                        ? "border-foreground"
                        : "border-border"
                    )}
                    style={{
                      backgroundColor: color.hex,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Size */}
            <div className="mb-6">
              <p className="font-medium mb-2">Size</p>
              <div className="flex gap-2 flex-wrap">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() =>
                      setSelectedSize(size)
                    }
                    className={cn(
                      "px-4 py-2 border text-sm",
                      selectedSize === size
                        ? "border-foreground"
                        : "border-border"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-8">
              <div className="flex border border-border">
                <button
                  onClick={() =>
                    setQuantity(Math.max(1, quantity - 1))
                  }
                  className="p-2"
                >
                  <Minus size={16} />
                </button>
                <span className="px-4 py-2">
                  {quantity}
                </span>
                <button
                  onClick={() =>
                    setQuantity(quantity + 1)
                  }
                  className="p-2"
                >
                  <Plus size={16} />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={!canAddToCart}
                className="px-6 py-3 bg-primary text-primary-foreground disabled:opacity-50"
              >
                Add to Cart
              </button>

              <button
                onClick={() =>
                  toggleItem(product.id)
                }
                className="p-3 border border-border"
              >
                <Heart
                  size={18}
                  className={
                    isWishlisted
                      ? "fill-current text-destructive"
                      : ""
                  }
                />
              </button>
            </div>

            {/* Features */}
            <div className="space-y-3 border-t pt-6 text-sm">
              <div className="flex items-center gap-3">
                <Truck size={16} />
                Free Shipping over ₹4,999
              </div>
              <div className="flex items-center gap-3">
                <RotateCcw size={16} />
                30-Day Returns
              </div>
              <div className="flex items-center gap-3">
                <Shield size={16} />
                Secure Checkout
              </div>
            </div>

          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-20">
            <h2 className="text-2xl font-semibold mb-6">
              You May Also Like
            </h2>
            <ProductGrid
              products={relatedProducts}
              columns={4}
            />
          </section>
        )}
      </div>
    </Layout>
  );
};

export default ProductDetail;
