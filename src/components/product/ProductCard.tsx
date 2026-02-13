import React from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { Product } from "@/types";
import { useWishlistContext } from "@/context/WishlistContext";
import { formatCurrency } from "@/lib/formatCurrency";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  className,
}) => {
  const { toggleItem, isInWishlist } = useWishlistContext();
  const isWishlisted = isInWishlist(product.id);

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) /
          product.originalPrice) *
          100
      )
    : 0;

  return (
    <div
      className={cn(
        "relative border border-border bg-card",
        className
      )}
    >
      {/* Product Image */}
      <Link to={`/product/${product.slug}`}>
        <div className="aspect-[3/4] bg-muted overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        </div>
      </Link>

      {/* Badges */}
      <div className="absolute top-3 left-3 flex flex-col gap-2">
        {product.isNew && (
          <span className="bg-primary text-primary-foreground px-2 py-1 text-xs font-medium">
            New
          </span>
        )}
        {discount > 0 && (
          <span className="bg-destructive text-destructive-foreground px-2 py-1 text-xs font-medium">
            -{discount}%
          </span>
        )}
      </div>

      {/* Wishlist Button */}
      <button
        onClick={(e) => {
          e.preventDefault();
          toggleItem(product.id);
        }}
        className={cn(
          "absolute top-3 right-3 p-2 bg-background border border-border",
          isWishlisted && "text-destructive"
        )}
        aria-label={
          isWishlisted
            ? "Remove from wishlist"
            : "Add to wishlist"
        }
      >
        <Heart
          className={cn(
            "h-4 w-4",
            isWishlisted && "fill-current"
          )}
        />
      </button>

      {/* Product Info */}
      <div className="p-4">
        <Link to={`/product/${product.slug}`}>
          <h3 className="text-sm font-medium mb-2 line-clamp-2">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-2">
          <span className="font-semibold">
            {formatCurrency(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              {formatCurrency(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Colors */}
        <div className="flex gap-2 mt-3">
          {product.colors.slice(0, 4).map((color) => (
            <span
              key={color.name}
              className="h-3 w-3 rounded-full border border-border"
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
          {product.colors.length > 4 && (
            <span className="text-xs text-muted-foreground">
              +{product.colors.length - 4}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
