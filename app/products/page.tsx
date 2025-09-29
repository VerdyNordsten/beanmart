'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import Link from 'next/link';
import { Product, ProductVariant, ProductImage } from '@/types';
import { useCart } from '@/stores/cart';
import { getProducts, getProductVariants, getProductImages } from '@/lib/db/services';
import ProductCard from '@/components/storefront/product-card';

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [variants, setVariants] = useState<Record<string, ProductVariant[]>>({});
  const [images, setImages] = useState<Record<string, ProductImage[]>>({});
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedRoast, setSelectedRoast] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('name');
  const [loading, setLoading] = useState(true);
  const { dispatch } = useCart();

  // Fetch products and related data
  useEffect(() => {
    const fetchProductsData = async () => {
      try {
        setLoading(true);
        const fetchedProducts = await getProducts();
        setProducts(fetchedProducts);
        setFilteredProducts(fetchedProducts);

        // Fetch variants and images for each product
        const variantsMap: Record<string, ProductVariant[]> = {};
        const imagesMap: Record<string, ProductImage[]> = {};

        for (const product of fetchedProducts) {
          const prodVariants = await getProductVariants(product.id);
          const prodImages = await getProductImages(product.id);
          variantsMap[product.id] = prodVariants;
          imagesMap[product.id] = prodImages;
        }

        setVariants(variantsMap);
        setImages(imagesMap);
      } catch (error) {
        console.error('Error fetching products:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProductsData();
  }, []);

  // Filter and sort products based on selections
  useEffect(() => {
    let result = [...products];
    
    // Apply search filter
    if (searchQuery) {
      result = result.filter(product => 
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    // Apply category filter
    if (selectedCategory !== 'all') {
      // In a real app, we would filter by category from the database
      // For now, we'll just add some mock categories
      if (selectedCategory === 'single-origin') {
        result = result.filter(product => product.name.toLowerCase().includes('single') || product.name.toLowerCase().includes('origin'));
      } else if (selectedCategory === 'blend') {
        result = result.filter(product => product.name.toLowerCase().includes('blend'));
      }
    }
    
    // Apply roast filter
    if (selectedRoast !== 'all') {
      if (selectedRoast === 'light') {
        result = result.filter(product => product.name.toLowerCase().includes('light'));
      } else if (selectedRoast === 'medium') {
        result = result.filter(product => product.name.toLowerCase().includes('medium'));
      } else if (selectedRoast === 'dark') {
        result = result.filter(product => product.name.toLowerCase().includes('dark'));
      }
    }
    
    // Apply sorting
    result.sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      } else if (sortBy === 'price-low') {
        const priceA = variants[a.id] && variants[a.id].length > 0 
          ? Math.min(...variants[a.id].map(v => v.price)) 
          : Infinity;
        const priceB = variants[b.id] && variants[b.id].length > 0 
          ? Math.min(...variants[b.id].map(v => v.price)) 
          : Infinity;
        return priceA - priceB;
      } else if (sortBy === 'price-high') {
        const priceA = variants[a.id] && variants[a.id].length > 0 
          ? Math.min(...variants[a.id].map(v => v.price)) 
          : Infinity;
        const priceB = variants[b.id] && variants[b.id].length > 0 
          ? Math.min(...variants[b.id].map(v => v.price)) 
          : Infinity;
        return priceB - priceA;
      }
      return 0;
    });
    
    setFilteredProducts(result);
  }, [products, variants, searchQuery, selectedCategory, selectedRoast, sortBy]);

  const addToCart = async (productId: string) => {
    // Get the product and its variants
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const productVariants = variants[productId] || [];
    const productImages = images[productId] || [];
    
    // Use the first variant if available (in a real app, we'd let user select variant)
    const variant = productVariants[0];
    if (variant) {
      dispatch({
        type: 'ADD_ITEM',
        payload: {
          variant,
          quantity: 1,
          product,
          images: productImages
        }
      });
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 flex justify-center items-center h-64">
        <p>Loading products...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Our Coffee Collection</h1>
        <p className="text-muted-foreground">
          Discover our premium selection of single origin and blended coffee beans
        </p>
      </div>

      {/* Filters and Search */}
      <div className="mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <Input
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="max-w-xs"
          />
          
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="single-origin">Single Origin</SelectItem>
              <SelectItem value="blend">Blend</SelectItem>
            </SelectContent>
          </Select>
          
          <Select value={selectedRoast} onValueChange={setSelectedRoast}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Roast Level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Roasts</SelectItem>
              <SelectItem value="light">Light Roast</SelectItem>
              <SelectItem value="medium">Medium Roast</SelectItem>
              <SelectItem value="dark">Dark Roast</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name">Name</SelectItem>
            <SelectItem value="price-low">Price: Low to High</SelectItem>
            <SelectItem value="price-high">Price: High to Low</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-12">
          <h3 className="text-xl font-medium mb-2">No products found</h3>
          <p className="text-muted-foreground">Try adjusting your search or filter criteria</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => {
            // Get the first variant for pricing and image
            const productVariants = variants[product.id] || [];
            const firstVariant = productVariants[0];
            const productImages = images[product.id] || [];
            
            return (
              <ProductCard
                key={product.id}
                product={product}
                variant={firstVariant}
                image={productImages[0] || null}
                onAddToCart={addToCart}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}