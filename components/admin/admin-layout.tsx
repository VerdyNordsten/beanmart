import { SignedIn, UserButton } from '@clerk/nextjs';
import { 
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Settings,
  Menu,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center space-x-2">
              <span className="text-xl font-bold">Roast & Relish Admin</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/admin" className="text-sm font-medium hover:text-amber-600 transition-colors flex items-center">
              <LayoutDashboard className="h-4 w-4 mr-2" />
              Dashboard
            </Link>
            <Link href="/admin/products" className="text-sm font-medium hover:text-amber-600 transition-colors flex items-center">
              <Package className="h-4 w-4 mr-2" />
              Products
            </Link>
            <Link href="/admin/orders" className="text-sm font-medium hover:text-amber-600 transition-colors flex items-center">
              <ShoppingCart className="h-4 w-4 mr-2" />
              Orders
            </Link>
            <Link href="/admin/customers" className="text-sm font-medium hover:text-amber-600 transition-colors flex items-center">
              <Users className="h-4 w-4 mr-2" />
              Customers
            </Link>
            <Link href="/admin/settings" className="text-sm font-medium hover:text-amber-600 transition-colors flex items-center">
              <Settings className="h-4 w-4 mr-2" />
              Settings
            </Link>
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-4">
            <SignedIn>
              <UserButton />
            </SignedIn>

            {/* Mobile Menu Button */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <div className="flex flex-col h-full">
                  <div className="flex justify-between items-center mb-8">
                    <Link href="/" className="flex items-center space-x-2">
                      <span className="text-xl font-bold">Roast & Relish Admin</span>
                    </Link>
                    <SheetTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <X className="h-5 w-5" />
                      </Button>
                    </SheetTrigger>
                  </div>
                  
                  <div className="flex flex-col space-y-4">
                    <Link href="/admin" className="text-lg font-medium flex items-center">
                      <LayoutDashboard className="h-5 w-5 mr-2" />
                      Dashboard
                    </Link>
                    <Link href="/admin/products" className="text-lg font-medium flex items-center">
                      <Package className="h-5 w-5 mr-2" />
                      Products
                    </Link>
                    <Link href="/admin/orders" className="text-lg font-medium flex items-center">
                      <ShoppingCart className="h-5 w-5 mr-2" />
                      Orders
                    </Link>
                    <Link href="/admin/customers" className="text-lg font-medium flex items-center">
                      <Users className="h-5 w-5 mr-2" />
                      Customers
                    </Link>
                    <Link href="/admin/settings" className="text-lg font-medium flex items-center">
                      <Settings className="h-5 w-5 mr-2" />
                      Settings
                    </Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar for larger screens */}
        <aside className="hidden md:block w-64 border-r p-4">
          <nav className="space-y-2">
            <Link href="/admin" className="flex items-center space-x-2 p-3 rounded-lg hover:bg-muted">
              <LayoutDashboard className="h-5 w-5" />
              <span>Dashboard</span>
            </Link>
            <Link href="/admin/products" className="flex items-center space-x-2 p-3 rounded-lg hover:bg-muted">
              <Package className="h-5 w-5" />
              <span>Products</span>
            </Link>
            <Link href="/admin/orders" className="flex items-center space-x-2 p-3 rounded-lg hover:bg-muted">
              <ShoppingCart className="h-5 w-5" />
              <span>Orders</span>
            </Link>
            <Link href="/admin/customers" className="flex items-center space-x-2 p-3 rounded-lg hover:bg-muted">
              <Users className="h-5 w-5" />
              <span>Customers</span>
            </Link>
            <Link href="/admin/settings" className="flex items-center space-x-2 p-3 rounded-lg hover:bg-muted">
              <Settings className="h-5 w-5" />
              <span>Settings</span>
            </Link>
          </nav>
        </aside>

        <main className="flex-1 p-4 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}