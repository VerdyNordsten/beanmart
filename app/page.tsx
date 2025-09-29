'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { SignedIn, SignedOut } from '@clerk/nextjs';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-amber-900 to-amber-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Roast & Relish</h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            Discover premium coffee beans sourced from the finest farms around the world. 
            Freshly roasted to perfection and delivered to your door.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products">
              <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-6 text-lg">
                Shop Coffee
              </Button>
            </Link>
            <SignedOut>
              <Link href="/sign-up">
                <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-amber-900 px-8 py-6 text-lg">
                  Join Us
                </Button>
              </Link>
            </SignedOut>
            <SignedIn>
              <Link href="/profile">
                <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-amber-900 px-8 py-6 text-lg">
                  My Account
                </Button>
              </Link>
            </SignedIn>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-amber-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Our Coffee?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-4">☕</div>
              <h3 className="text-xl font-semibold mb-2">Premium Quality</h3>
              <p className="text-gray-600">
                We source our beans directly from sustainable farms and roast them in small batches for maximum freshness.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-4">🌱</div>
              <h3 className="text-xl font-semibold mb-2">Ethically Sourced</h3>
              <p className="text-gray-600">
                We work directly with farmers to ensure fair trade practices and support sustainable farming communities.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md text-center">
              <div className="text-4xl mb-4">🚚</div>
              <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">
                Enjoy your coffee within days of roasting with our quick and reliable shipping options.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-amber-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Experience Premium Coffee?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join thousands of coffee lovers who start their day with a perfect cup of Roast & Relish coffee.
          </p>
          <Link href="/products">
            <Button size="lg" className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 text-lg">
              Explore Our Collection
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}