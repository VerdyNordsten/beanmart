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
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Plus,
  Search,
  Edit,
  Trash,
  Package,
  Eye,
  Filter,
  MoreVertical
} from 'lucide-react';
import Link from 'next/link';
import { Product, ProductVariant, Category } from '@/types';
import { 
  getProducts, 
  getProductVariants, 
  deleteProduct,
  getCategories
} from '@/lib/db/services';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [variants, setVariants] = useState<Record<string, ProductVariant[]>>({});
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');

  // Fetch products, variants, and categories
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        // Get all products
        const fetchedProducts = await getProducts();
        setProducts(fetchedProducts);
        
        // Get all categories
        const fetchedCategories = await getCategories();
        setCategories(fetchedCategories);
        
        // Get variants for each product
        const variantsMap: Record<string, ProductVariant[]> = {};
        for (const product of fetchedProducts) {
          const prodVariants = await getProductVariants(product.id);
          variantsMap[product.id] = prodVariants;
        }
        setVariants(variantsMap);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filter products based on selections
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (typeof product.description === 'object' && 
                           product.description.content && 
                           product.description.content.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesStatus = filterStatus === 'all' || 
                         (filterStatus === 'active' && product.is_active) || 
                         (filterStatus === 'inactive' && !product.is_active);
    
    // For category filtering, we need to match the category name
    const category = categories.find(cat => cat.id === product.category_id);
    const matchesCategory = filterCategory === 'all' || 
                           (category && category.id === filterCategory);
    
    return matchesSearch && matchesStatus && matchesCategory;
  });

  const handleDeleteProduct = async (productId: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await deleteProduct(productId);
        setProducts(products.filter(p => p.id !== productId));
      } catch (error) {
        console.error('Error deleting product:', error);
        alert('Error deleting product. Please try again.');
      }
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
    <div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Products</h1>
          <p className="text-muted-foreground">Manage your coffee products and inventory</p>
        </div>
        <Link href="/admin/products/new">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Product
          </Button>
        </Link>
      </div>

      {/* Filters and Search */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>
            
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger>
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterCategory} onValueChange={setFilterCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map(category => (
                  <SelectItem key={category.id} value={category.id}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Product List */}
      <div className="grid grid-cols-1 gap-6">
        {filteredProducts.map((product) => {
          const productVariants = variants[product.id] || [];
          const priceRange = productVariants.length > 0 
            ? `${Math.min(...productVariants.map(v => v.price)).toFixed(2)} - ${Math.max(...productVariants.map(v => v.price)).toFixed(2)}`
            : 'N/A';
          
          return (
            <Card key={product.id}>
              <CardHeader className="flex flex-row items-start justify-between">
                <div>
                  <CardTitle className="text-xl">{product.name}</CardTitle>
                  <div className="flex items-center mt-2 gap-2">
                    <Badge variant={product.is_active ? "default" : "destructive"}>
                      {product.is_active ? "Active" : "Inactive"}
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {productVariants.length} variant{productVariants.length !== 1 ? 's' : ''}
                    </span>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Link href={`/products/${product.id}`}>
                    <Button variant="outline" size="icon">
                      <Eye className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link href={`/admin/products/${product.id}/edit`}>
                    <Button variant="outline" size="icon">
                      <Edit className="h-4 w-4" />
                    </Button>
                  </Link>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" size="icon" className="text-red-500">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem 
                        onClick={() => handleDeleteProduct(product.id)}
                        className="text-red-600"
                      >
                        <Trash className="h-4 w-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Price Range</p>
                    <p className="font-medium">${priceRange}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Description</p>
                    <p className="font-medium">
                      {typeof product.description === 'object' && product.description.content
                        ? product.description.content.substring(0, 100) + '...'
                        : 'No description available'}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Variants</p>
                    <div className="space-y-1">
                      {productVariants.slice(0, 3).map(variant => (
                        <p key={variant.id} className="text-sm">
                          {variant.name} - ${variant.price.toFixed(2)} (Stock: {variant.stock_quantity})
                        </p>
                      ))}
                      {productVariants.length > 3 && (
                        <p className="text-sm text-muted-foreground">
                          +{productVariants.length - 3} more variant{productVariants.length - 3 > 1 ? 's' : ''}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <Package className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-xl font-medium mb-2">No products found</h3>
          <p className="text-muted-foreground mb-4">
            {searchQuery ? 'Try adjusting your search terms' : 'Add your first product to get started'}
          </p>
          <Link href="/admin/products/new">
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}