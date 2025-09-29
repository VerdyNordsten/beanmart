'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Star, ShoppingCart, RotateCcw, Package, Coffee } from 'lucide-react';
import { Product, ProductVariant, ProductImage } from '@/types';
import { useCart } from '@/stores/cart';
import { getProductById, getProductVariants, getProductImages } from '@/lib/db/services';
import { notFound } from 'next/navigation';

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const [product, setProduct] = useState<Product | null>(null);
  const [variants, setVariants] = useState<ProductVariant[]>([]);
  const [images, setImages] = useState<ProductImage[]>([]);
  const [selectedVariant, setSelectedVariant] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [loading, setLoading] = useState(true);
  const [productId, setProductId] = useState<string | null>(null);
  const { dispatch } = useCart();

  useEffect(() => {
    // Resolve the params promise
    const resolveParams = async () => {
      const resolvedParams = await params;
      setProductId(resolvedParams.id);
    };
    
    resolveParams();
  }, [params]);

  useEffect(() => {
    if (!productId) return;
    
    const fetchProductData = async () => {
      try {
        setLoading(true);
        
        // In a real app, we would use the actual product ID from params
        // For now, I'll use a mock ID to demonstrate the pattern
        const id = productId;
        
        // Mock data for now until we have real data from Supabase
        const mockProduct: Product = {
          id: id,
          name: 'Ethiopian Single Origin',
          slug: 'ethiopian-single-origin',
          description: { content: 'Experience the bright and floral notes of our Ethiopian Single Origin coffee. This premium bean features distinctive bergamot and lemon notes with a bright, wine-like acidity. Grown at high altitudes in the Yirgacheffe region, these beans are hand-picked and processed using traditional methods that highlight their unique characteristics.' },
          category_id: '1',
          is_active: true,
          created_at: '2025-01-01T00:00:00Z',
          updated_at: '2025-01-01T00:00:00Z',
        };

        const mockVariants: ProductVariant[] = [
          {
            id: 'v1',
            product_id: id,
            name: '250g / Whole Bean',
            price: 18.99,
            sku: 'ESO-250-WB',
            stock_quantity: 50,
            created_at: '2025-01-01T00:00:00Z',
          },
          {
            id: 'v2',
            product_id: id,
            name: '500g / Whole Bean',
            price: 34.99,
            sku: 'ESO-500-WB',
            stock_quantity: 30,
            created_at: '2025-01-01T00:00:00Z',
          },
          {
            id: 'v3',
            product_id: id,
            name: '250g / Ground (Espresso)',
            price: 19.99,
            sku: 'ESO-250-GR-ESP',
            stock_quantity: 40,
            created_at: '2025-01-01T00:00:00Z',
          },
          {
            id: 'v4',
            product_id: id,
            name: '500g / Ground (French Press)',
            price: 36.99,
            sku: 'ESO-500-GR-FP',
            stock_quantity: 25,
            created_at: '2025-01-01T00:00:00Z',
          },
          {
            id: 'v5',
            product_id: id,
            name: '1kg / Whole Bean',
            price: 64.99,
            sku: 'ESO-1000-WB',
            stock_quantity: 15,
            created_at: '2025-01-01T00:00:00Z',
          },
        ];

        const mockImages: ProductImage[] = [
          {
            id: 'img1',
            product_id: id,
            image_url: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=800&h=800&fit=crop',
            alt_text: 'Ethiopian Single Origin Coffee Beans',
            display_order: 0,
          },
          {
            id: 'img2',
            product_id: id,
            image_url: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800&h=800&fit=crop',
            alt_text: 'Ethiopian Single Origin Coffee Bag',
            display_order: 1,
          },
          {
            id: 'img3',
            product_id: id,
            image_url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&h=800&fit=crop',
            alt_text: 'Cup of Ethiopian Single Origin Coffee',
            display_order: 2,
          },
        ];

        setProduct(mockProduct);
        setVariants(mockVariants);
        setImages(mockImages);
        
        if (mockVariants.length > 0) {
          setSelectedVariant(mockVariants[0].id);
        }
      } catch (error) {
        console.error('Error fetching product:', error);
        notFound();
      } finally {
        setLoading(false);
      }
    };

    fetchProductData();
  }, [productId]);

  const currentVariant = variants.find(v => v.id === selectedVariant);

  const addToCart = () => {
    if (!currentVariant || !product) return;
    
    dispatch({
      type: 'ADD_ITEM',
      payload: {
        variant: currentVariant,
        quantity,
        product,
        images
      }
    });
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 flex justify-center items-center h-64">
        <p>Loading product...</p>
      </div>
    );
  }

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div>
          <div className="relative aspect-square rounded-lg overflow-hidden mb-4">
            {images.length > 0 && images[0] && (
              <img 
                src={images[0].image_url} 
                alt={images[0].alt_text || product.name} 
                className="w-full h-full object-cover"
              />
            )}
          </div>
          
          {/* Thumbnail gallery */}
          <div className="grid grid-cols-3 gap-4">
            {images.map((img) => (
              <div 
                key={img.id} 
                className="aspect-square rounded-md overflow-hidden border border-muted cursor-pointer"
              >
                <img 
                  src={img.image_url} 
                  alt={img.alt_text} 
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
        
        {/* Product Details */}
        <div>
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
          
          <div className="flex items-center mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`w-5 h-5 ${i < 4 ? 'text-amber-500 fill-amber-500' : 'text-muted-foreground'}`} 
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground ml-2">(4.8) 120 reviews</span>
          </div>
          
          {currentVariant && (
            <div className="text-3xl font-bold mb-6">${currentVariant.price.toFixed(2)}</div>
          )}
          
          <div className="prose max-w-none mb-8">
            <p className="text-muted-foreground mb-4">
              {typeof product.description === 'object' && product.description.content
                ? product.description.content 
                : 'Premium coffee beans with rich flavor notes'}
            </p>
            
            <h3 className="font-semibold text-lg mt-6 mb-3">Tasting Notes</h3>
            <ul className="list-disc pl-5 space-y-1 mb-4">
              <li>Bright, wine-like acidity</li>
              <li>Distinctive bergamot and lemon notes</li>
              <li>Light to medium body</li>
              <li>Clean finish with floral hints</li>
            </ul>
            
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="flex items-center">
                <Coffee className="h-5 w-5 mr-2 text-amber-600" />
                <span>Origin: Ethiopia, Yirgacheffe</span>
              </div>
              <div className="flex items-center">
                <Package className="h-5 w-5 mr-2 text-amber-600" />
                <span>Process: Washed</span>
              </div>
              <div className="flex items-center">
                <RotateCcw className="h-5 w-5 mr-2 text-amber-600" />
                <span>Roast: Light</span>
              </div>
              <div className="flex items-center">
                <Star className="h-5 w-5 mr-2 text-amber-600" />
                <span>Altitude: 1,700-2,200m</span>
              </div>
            </div>
          </div>
          
          {/* Variant Selection */}
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3">Select Option</h3>
            <Select value={selectedVariant} onValueChange={setSelectedVariant}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Choose size and grind" />
              </SelectTrigger>
              <SelectContent>
                {variants.map((variant) => (
                  <SelectItem key={variant.id} value={variant.id}>
                    {variant.name} - ${variant.price.toFixed(2)} ({variant.stock_quantity} in stock)
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          {/* Quantity and Add to Cart */}
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-3">Quantity</h3>
              <div className="flex items-center">
                <Button 
                  variant="outline" 
                  size="icon" 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                >
                  -
                </Button>
                <span className="mx-4 text-lg w-10 text-center">{quantity}</span>
                <Button 
                  variant="outline" 
                  size="icon" 
                  onClick={() => setQuantity(q => q + 1)}
                >
                  +
                </Button>
              </div>
            </div>
            
            <div className="flex-1 w-full">
              <Button 
                onClick={addToCart} 
                className="w-full bg-amber-600 hover:bg-amber-700 text-white h-12 text-lg"
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                Add to Cart - ${currentVariant ? (currentVariant.price * quantity).toFixed(2) : '0.00'}
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Product Details Section */}
      <div className="mt-16">
        <Card>
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold mb-6">About This Coffee</h2>
            <div className="prose max-w-none">
              <p>
                Our Ethiopian Single Origin comes from the renowned Yirgacheffe region, known for producing some of the world's finest Arabica coffee. The beans are grown by smallholder farmers at altitudes between 1,700-2,200 meters, where the cool climate and rich soil create ideal conditions for developing the coffee's distinctive flavor profile.
              </p>
              
              <p className="mt-4">
                The beans are hand-picked at peak ripeness and processed using traditional washed methods, which enhance the coffee's bright acidity and clean flavor. Each batch is carefully roasted in small quantities to preserve the delicate flavor notes that make this coffee special.
              </p>
              
              <h3 className="text-xl font-semibold mt-6 mb-3">Brewing Recommendations</h3>
              <p>
                This light roast Ethiopian coffee is best prepared using pour-over methods like V60 or Chemex to highlight its bright acidity and floral notes. For a full-bodied cup, try using a French press. The recommended water temperature is 195-205°F with a medium grind for optimal extraction.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}