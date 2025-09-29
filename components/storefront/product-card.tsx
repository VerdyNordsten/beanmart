import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, ShoppingCart, Package } from 'lucide-react';
import { Product, ProductVariant, ProductImage } from '@/types';
import { useCart } from '@/stores/cart';
import Link from 'next/link';

interface ProductCardProps {
  product: Product;
  variant: ProductVariant | null;
  image: ProductImage | null;
  onAddToCart: (productId: string) => void;
}

export default function ProductCard({ product, variant, image, onAddToCart }: ProductCardProps) {
  const { cart } = useCart();

  return (
    <Card className="overflow-hidden flex flex-col h-full border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-white">
      <div className="relative aspect-square overflow-hidden">
        {image ? (
          <img 
            src={image.image_url} 
            alt={image.alt_text || product.name} 
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-amber-100 flex items-center justify-center">
            <Package className="h-12 w-12 text-amber-500" />
          </div>
        )}
        <div className="absolute top-2 right-2">
          <Badge variant="secondary" className="bg-amber-500/90 text-white">
            {product.is_active ? 'In Stock' : 'Out of Stock'}
          </Badge>
        </div>
      </div>
      
      <CardHeader className="pb-2 flex-1">
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg text-amber-900">{product.name}</CardTitle>
          {variant && (
            <span className="text-lg font-bold text-amber-700">${variant.price.toFixed(2)}</span>
          )}
        </div>
        <div className="flex items-center mt-1">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={`w-4 h-4 ${i < 4 ? 'text-amber-500 fill-amber-500' : 'text-muted-foreground'}`} 
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground ml-1">(4.8)</span>
        </div>
      </CardHeader>
      
      <CardContent className="pb-2 flex-1">
        <p className="text-sm text-muted-foreground line-clamp-2 h-12">
          {typeof product.description === 'object' && product.description.content
            ? product.description.content 
            : 'Premium coffee beans with rich flavor notes'}
        </p>
      </CardContent>
      
      <CardFooter className="flex flex-col gap-2 pt-2">
        <Button 
          onClick={() => onAddToCart(product.id)} 
          className="w-full bg-amber-600 hover:bg-amber-700 text-white"
        >
          <ShoppingCart className="mr-2 h-4 w-4" />
          Add to Cart
        </Button>
        <Link href={`/products/${product.id}`} className="w-full">
          <Button variant="outline" className="w-full border-amber-600 text-amber-700 hover:bg-amber-50">
            View Details
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}