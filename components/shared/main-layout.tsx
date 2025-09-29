'use client';

import { ClerkLoaded, ClerkLoading, UserButton } from '@clerk/nextjs';
import { 
  Sparkles,
  ShoppingCart,
  Menu,
  X,
  User,
  Package,
  ShoppingCart as ShoppingCartIcon,
  Star,
  Truck,
  Award
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { 
  SignedIn, 
  SignedOut,
  SignInButton,
  SignUpButton 
} from '@clerk/nextjs';
import { cn } from '@/lib/utils';
import { useCart } from '@/stores/cart';

interface MainLayoutProps {
  children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const { cart } = useCart();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-amber-50 to-white">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 w-full border-b border-amber-200 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 shadow-sm">
        <div className="container flex h-16 items-center justify-between px-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center space-x-2">
              <div className="relative">
                <Sparkles className="h-8 w-8 text-amber-600" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-amber-700 to-amber-900 bg-clip-text text-transparent">
                Roast & Relish
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/products" className="text-sm font-medium hover:text-amber-600 transition-colors relative group">
              Shop
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="/about" className="text-sm font-medium hover:text-amber-600 transition-colors relative group">
              About
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>
            <Link href="/contact" className="text-sm font-medium hover:text-amber-600 transition-colors relative group">
              Contact
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-amber-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
            {/* Cart Button */}
            <Link href="/cart" className="relative">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5 text-amber-700" />
                {cart.items.length > 0 && (
                  <span className="absolute -top-2 -right-2 bg-amber-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                    {cart.items.reduce((total, item) => total + item.quantity, 0)}
                  </span>
                )}
              </Button>
            </Link>

            {/* User Actions */}
            <div className="hidden md:flex items-center gap-2">
              <SignedOut>
                <SignInButton mode="modal">
                  <Button variant="ghost" className="text-amber-700 hover:text-amber-900">Sign In</Button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <Button className="bg-amber-600 hover:bg-amber-700 text-white">Sign Up</Button>
                </SignUpButton>
              </SignedOut>
              <SignedIn>
                <div className="flex items-center gap-2">
                  <Link href="/profile">
                    <Button variant="ghost" size="icon">
                      <User className="h-5 w-5 text-amber-700" />
                    </Button>
                  </Link>
                  <UserButton />
                </div>
              </SignedIn>
            </div>

            {/* Mobile Menu Button */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden text-amber-700">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px] bg-amber-50">
                <div className="flex flex-col h-full">
                  <div className="flex justify-between items-center mb-8">
                    <Link href="/" className="flex items-center space-x-2">
                      <Sparkles className="h-8 w-8 text-amber-600" />
                      <span className="text-xl font-bold text-amber-900">Roast & Relish</span>
                    </Link>
                    <SheetTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <X className="h-5 w-5 text-amber-700" />
                      </Button>
                    </SheetTrigger>
                  </div>
                  
                  <div className="flex flex-col space-y-6">
                    <Link href="/products" className="text-lg font-medium py-2 hover:text-amber-700">
                      Shop
                    </Link>
                    <Link href="/about" className="text-lg font-medium py-2 hover:text-amber-700">
                      About
                    </Link>
                    <Link href="/contact" className="text-lg font-medium py-2 hover:text-amber-700">
                      Contact
                    </Link>
                    
                    <div className="pt-8 space-y-4">
                      <div className="flex items-center gap-2 p-3 bg-white rounded-lg">
                        <ShoppingCart className="h-5 w-5 text-amber-700" />
                        <span>Cart ({cart.items.reduce((total, item) => total + item.quantity, 0)})</span>
                      </div>
                      
                      <SignedOut>
                        <div className="flex flex-col gap-2">
                          <SignInButton mode="modal">
                            <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white">Sign In</Button>
                          </SignInButton>
                          <SignUpButton mode="modal">
                            <Button variant="outline" className="w-full border-amber-600 text-amber-700 hover:bg-amber-50">Sign Up</Button>
                          </SignUpButton>
                        </div>
                      </SignedOut>
                      
                      <SignedIn>
                        <Link href="/profile" className="flex items-center gap-2 p-3 bg-white rounded-lg hover:bg-amber-100">
                          <User className="h-5 w-5 text-amber-700" />
                          <span>My Profile</span>
                        </Link>
                        <div className="p-3 bg-white rounded-lg">
                          <UserButton />
                        </div>
                      </SignedIn>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-amber-900 to-amber-800 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Sparkles className="h-8 w-8" />
                <span className="text-xl font-bold">Roast & Relish</span>
              </div>
              <p className="text-amber-200 mb-4">
                Premium coffee beans sourced from the finest farms around the world.
              </p>
              <div className="flex space-x-4">
                <div className="flex items-center text-amber-200">
                  <Truck className="h-5 w-5 mr-2" />
                  <span className="text-sm">Free Shipping</span>
                </div>
                <div className="flex items-center text-amber-200">
                  <Award className="h-5 w-5 mr-2" />
                  <span className="text-sm">Quality</span>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Shop</h3>
              <ul className="space-y-2 text-amber-200">
                <li><Link href="/products" className="hover:text-white transition-colors">All Products</Link></li>
                <li><Link href="/products?category=single-origin" className="hover:text-white transition-colors">Single Origin</Link></li>
                <li><Link href="/products?category=blend" className="hover:text-white transition-colors">Blends</Link></li>
                <li><Link href="/products?roast=light" className="hover:text-white transition-colors">Light Roast</Link></li>
                <li><Link href="/products?roast=medium" className="hover:text-white transition-colors">Medium Roast</Link></li>
                <li><Link href="/products?roast=dark" className="hover:text-white transition-colors">Dark Roast</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-amber-200">
                <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                <li><Link href="/shipping" className="hover:text-white transition-colors">Shipping Info</Link></li>
                <li><Link href="/returns" className="hover:text-white transition-colors">Returns</Link></li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-amber-200">
                <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
                <li><Link href="/contact" className="hover:text-white transition-colors">Help Center</Link></li>
                <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-amber-700 mt-8 pt-8 text-center text-amber-300">
            <p>&copy; {new Date().getFullYear()} Roast & Relish. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}