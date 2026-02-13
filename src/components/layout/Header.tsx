import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Search, ShoppingBag, Heart } from "lucide-react";
import { useCartContext } from "@/context/CartContext";
import { useWishlistContext } from "@/context/WishlistContext";

const navLinks = [
  { name: "New Arrivals", href: "/products?filter=new" },
  { name: "Men", href: "/products?category=men" },
  { name: "Women", href: "/products?category=women" },
  { name: "Sneakers", href: "/products?category=sneakers" },
  { name: "Accessories", href: "/products?category=accessories" },
];

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { totalItems } = useCartContext();
  const { totalItems: wishlistCount } = useWishlistContext();

  return (
    <>
      <header className="fixed left-0 right-0 top-0 z-50 bg-background border-b">

        {/* Announcement Bar */}
        <div className="bg-primary text-primary-foreground py-2 text-center text-xs font-medium tracking-wide">
          FREE SHIPPING ON ORDERS OVER ₹4,999 | NEW SEASON DROPS WEEKLY
        </div>

        <div className="container mx-auto px-6">

          {/* Main Header Row */}
          <div className="flex items-center justify-between h-20">

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Logo */}
            <Link
              to="/"
              className="text-2xl md:text-3xl tracking-wide"
              style={{ fontFamily: "Bungee, sans-serif" }}
            >
              URBANWEAR
            </Link>

            {/* Search Bar */}
            <div className="hidden lg:flex flex-1 max-w-2xl mx-10">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search products, brands and more"
                  className="w-full border border-border rounded-md py-2 pl-10 pr-4 bg-secondary focus:outline-none"
                />
              </div>
            </div>

            {/* Right Section */}
            <div className="flex items-center gap-6">

              {/* Account (Redirects to Login) */}
              <Link
                to="/login"
                className="hidden md:flex flex-col text-sm leading-tight"
              >
                <span className="text-xs text-muted-foreground">
                  Hello, sign in
                </span>
                <span className="font-semibold">
                  Account & Orders
                </span>
              </Link>

              {/* Wishlist */}
              <Link to="/wishlist" className="relative">
                <Heart size={20} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-accent text-accent-foreground text-xs flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <Link to="/cart" className="relative">
                <ShoppingBag size={20} />
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-accent text-accent-foreground text-xs flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </Link>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex justify-center gap-10 pb-4 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="hover:text-primary"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* Mobile Menu (No Animation) */}
      {isMenuOpen && (
        <div className="lg:hidden bg-background border-t">
          <nav className="p-6 space-y-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="block text-lg font-semibold"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      )}

      {/* Spacer */}
      <div className="h-28" />
    </>
  );
};
