import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Coffee, Leaf, Award, Users } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-amber-800 to-amber-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Story</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90">
            Roast & Relish: Crafting exceptional coffee experiences since 2020
          </p>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-amber-900 mb-6">Our Mission</h2>
            <p className="text-lg text-gray-700">
              At Roast & Relish, we believe that every cup of coffee tells a story. 
              Our mission is to source the finest beans from sustainable farms, 
              roast them to perfection, and deliver an exceptional coffee experience 
              directly to your doorstep.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-amber-900 mb-4">Ethically Sourced</h3>
              <p className="text-gray-700 mb-4">
                We work directly with farmers to ensure fair trade practices and support sustainable farming communities. 
                Every purchase contributes to the livelihood of farming families around the world.
              </p>
              <p className="text-gray-700">
                Our direct trade relationships ensure that farmers receive fair compensation for their exceptional work, 
                encouraging the cultivation of premium beans.
              </p>
            </div>
            <div className="bg-amber-100 rounded-xl p-6">
              <div className="flex justify-center mb-4">
                <Leaf className="h-12 w-12 text-amber-700" />
              </div>
              <p className="text-center text-amber-900 font-medium">
                "We're committed to environmental sustainability and ethical sourcing practices that benefit both farmers and the planet."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-amber-100">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-amber-900 mb-16">Our Values</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="border-0 shadow-lg bg-white">
              <CardContent className="p-6 text-center">
                <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Coffee className="h-8 w-8 text-amber-700" />
                </div>
                <h3 className="text-xl font-bold text-amber-900 mb-2">Quality</h3>
                <p className="text-gray-700">
                  We source our beans directly from sustainable farms and roast them in small batches for maximum freshness.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-0 shadow-lg bg-white">
              <CardContent className="p-6 text-center">
                <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-amber-700" />
                </div>
                <h3 className="text-xl font-bold text-amber-900 mb-2">Excellence</h3>
                <p className="text-gray-700">
                  From bean selection to roasting to packaging, we maintain the highest standards in every step.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-0 shadow-lg bg-white">
              <CardContent className="p-6 text-center">
                <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-amber-700" />
                </div>
                <h3 className="text-xl font-bold text-amber-900 mb-2">Community</h3>
                <p className="text-gray-700">
                  We build relationships with farmers, customers, and partners based on trust and mutual respect.
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-0 shadow-lg bg-white">
              <CardContent className="p-6 text-center">
                <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Leaf className="h-8 w-8 text-amber-700" />
                </div>
                <h3 className="text-xl font-bold text-amber-900 mb-2">Sustainability</h3>
                <p className="text-gray-700">
                  We're committed to environmentally responsible practices throughout our supply chain.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Roasting Process */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-amber-900 mb-6">The Art of Roasting</h2>
            <p className="text-lg text-gray-700">
              Our master roasters carefully monitor temperature and timing to bring out the unique characteristics of each bean. 
              Every batch is roasted to perfection, ensuring consistent flavor and quality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="text-2xl font-bold text-amber-700">1</div>
              </div>
              <h3 className="text-xl font-bold text-amber-900 mb-2">Bean Selection</h3>
              <p className="text-gray-700">
                We carefully select beans from farms that meet our quality and sustainability standards.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="text-2xl font-bold text-amber-700">2</div>
              </div>
              <h3 className="text-xl font-bold text-amber-900 mb-2">Precision Roasting</h3>
              <p className="text-gray-700">
                Small batches are roasted to highlight the unique flavors of each origin.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="text-2xl font-bold text-amber-700">3</div>
              </div>
              <h3 className="text-xl font-bold text-amber-900 mb-2">Quality Control</h3>
              <p className="text-gray-700">
                Each batch is evaluated to ensure it meets our exacting standards before packaging.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-amber-700 to-amber-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Experience the Difference</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Discover why coffee lovers trust Roast & Relish for their daily brew needs. 
            Start your journey with our premium coffee selection today.
          </p>
          <Link href="/products">
            <Button size="lg" className="bg-white text-amber-900 hover:bg-amber-100 text-lg px-8 py-6">
              Shop Our Collection
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}