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
  Package,
  User,
  MapPin,
  Mail,
  Calendar,
  DollarSign,
  CreditCard,
  Truck,
  CheckCircle,
  XCircle,
  Clock,
  AlertCircle
} from 'lucide-react';
import { Order, OrderItem } from '@/types';
import { getOrderById, updateOrderStatus, addTrackingNumber } from '@/lib/db/services';

// Mock data for a single order - in a real app this would come from the database
const mockOrder: Order = {
  id: '1',
  user_id: 'user_123',
  status: 'pending_payment',
  total_amount: 89.99,
  shipping_address: {
    street_address: '123 Main St',
    city: 'New York',
    state_province: 'NY',
    postal_code: '10001',
    country: 'USA'
  },
  customer_email: 'customer@example.com',
  created_at: '2025-01-15T10:30:00Z',
  updated_at: '2025-01-15T10:30:00Z'
};

// Mock order items
const mockOrderItems: OrderItem[] = [
  {
    id: 'oi1',
    order_id: '1',
    variant_id: 'v1',
    quantity: 2,
    price_at_purchase: 34.99
  },
  {
    id: 'oi2',
    order_id: '1',
    variant_id: 'v3',
    quantity: 1,
    price_at_purchase: 16.99
  }
];

export default function AdminOrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const [order, setOrder] = useState<Order | null>(null);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [newTrackingNumber, setNewTrackingNumber] = useState('');
  const [orderId, setOrderId] = useState<string | null>(null);

  useEffect(() => {
    // Resolve the params promise
    const resolveParams = async () => {
      const resolvedParams = await params;
      setOrderId(resolvedParams.id);
    };
    
    resolveParams();
  }, [params]);

  useEffect(() => {
    if (!orderId) return;
    
    const fetchOrder = async () => {
      try {
        setLoading(true);
        // In a real app, we would fetch the order from the database
        // const fetchedOrder = await getOrderById(orderId);
        setOrder(mockOrder);
        setOrderItems(mockOrderItems);
      } catch (error) {
        console.error('Error fetching order:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId]);

  const handleStatusChange = async (newStatus: string) => {
    if (!order) return;
    
    try {
      // In a real app, this would call the updateOrderStatus function
      console.log(`Updating order ${order.id} to status ${newStatus}`);
      
      // Update the order in the state
      setOrder({ ...order, status: newStatus as 'pending_payment' | 'processing' | 'shipped' | 'delivered' | 'cancelled', updated_at: new Date().toISOString() });
      
      alert(`Order status updated to ${newStatus.replace('_', ' ')}`);
    } catch (error) {
      console.error('Error updating order status:', error);
      alert('Error updating order status. Please try again.');
    }
  };

  const handleAddTracking = () => {
    if (!order || !newTrackingNumber.trim()) return;
    
    // In a real app, this would update the order in the database
    setOrder({ ...order, tracking_number: newTrackingNumber });
    setNewTrackingNumber('');
    alert('Tracking number added successfully');
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 flex justify-center items-center h-64">
        <p>Loading order details...</p>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container mx-auto px-4 py-8 flex justify-center items-center h-64">
        <p>Order not found</p>
      </div>
    );
  }

  // Helper function to get status options based on current status
  const getStatusOptions = (currentStatus: string) => {
    switch (currentStatus) {
      case 'pending_payment':
        return [
          { value: 'processing', label: 'Processing' },
          { value: 'cancelled', label: 'Cancelled' }
        ];
      case 'processing':
        return [
          { value: 'shipped', label: 'Shipped' },
          { value: 'cancelled', label: 'Cancelled' }
        ];
      case 'shipped':
        return [
          { value: 'delivered', label: 'Delivered' },
          { value: 'processing', label: 'Return to Processing' }
        ];
      case 'delivered':
        return [
          { value: 'delivered', label: 'Delivered' }
        ];
      case 'cancelled':
        return [
          { value: 'pending_payment', label: 'Return to Pending Payment' }
        ];
      default:
        return [
          { value: 'pending_payment', label: 'Pending Payment' },
          { value: 'processing', label: 'Processing' },
          { value: 'shipped', label: 'Shipped' },
          { value: 'delivered', label: 'Delivered' },
          { value: 'cancelled', label: 'Cancelled' }
        ];
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending_payment':
        return 'bg-orange-100 text-orange-800';
      case 'processing':
        return 'bg-yellow-100 text-yellow-800';
      case 'shipped':
        return 'bg-blue-100 text-blue-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending_payment':
        return <Clock className="h-4 w-4 mr-1" />;
      case 'processing':
        return <Package className="h-4 w-4 mr-1" />;
      case 'shipped':
        return <Truck className="h-4 w-4 mr-1" />;
      case 'delivered':
        return <CheckCircle className="h-4 w-4 mr-1" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4 mr-1" />;
      default:
        return <Package className="h-4 w-4 mr-1" />;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Order Details</h1>
          <p className="text-muted-foreground">Order #{order.id}</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge className={getStatusColor(order.status)}>
            {getStatusIcon(order.status)}
            {order.status.replace('_', ' ')}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Order Items and Status */}
        <div className="lg:col-span-2 space-y-6">
          {/* Order Items */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Package className="h-5 w-5 mr-2" />
                Order Items
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {orderItems.map((item) => (
                  <div key={item.id} className="flex justify-between items-center pb-4 border-b last:border-0 last:pb-0">
                    <div>
                      <p className="font-medium">Ethiopian Single Origin</p> {/* In a real app, this would come from the product */}
                      <p className="text-sm text-muted-foreground">500g / Whole Bean</p>
                      <p className="text-sm">Qty: {item.quantity}</p>
                    </div>
                    <p className="font-medium">${(item.price_at_purchase * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Payment Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CreditCard className="h-5 w-5 mr-2" />
                Payment Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Payment Method</p>
                  <p className="font-medium">Bank Transfer</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Payment Status</p>
                  <p className="font-medium">
                    <Badge variant="outline" className="capitalize">
                      {order.status.replace('_', ' ')}
                    </Badge>
                  </p>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-sm text-muted-foreground">Payment Instructions</p>
                <div className="bg-amber-50 border border-amber-200 rounded-md p-4 mt-2">
                  <p className="font-mono">Bank: Coffee Shop Financial</p>
                  <p className="font-mono">Account: 1234567890</p>
                  <p className="font-mono">Routing: 987654321</p>
                  <p className="font-mono mt-2">Reference: #{order.id}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Customer Info, Shipping, Actions */}
        <div className="space-y-6">
          {/* Customer Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <User className="h-5 w-5 mr-2" />
                Customer Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground">Name</p>
                  <p className="font-medium">John Doe</p> {/* In a real app, this would come from the user profile */}
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email</p>
                  <p className="font-medium">{order.customer_email}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">User ID</p>
                  <p className="font-mono text-sm">{order.user_id}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Order Date</p>
                  <p className="font-medium">{new Date(order.created_at).toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Shipping Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <MapPin className="h-5 w-5 mr-2" />
                Shipping Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground">Address</p>
                  <p className="font-medium">
                    {order.shipping_address.street_address}<br />
                    {order.shipping_address.city}, {order.shipping_address.state_province} {order.shipping_address.postal_code}<br />
                    {order.shipping_address.country}
                  </p>
                </div>
                
                {order.tracking_number ? (
                  <div>
                    <p className="text-sm text-muted-foreground">Tracking Number</p>
                    <p className="font-medium">{order.tracking_number}</p>
                  </div>
                ) : (
                  <div className="pt-2">
                    <Input
                      placeholder="Add tracking number"
                      value={newTrackingNumber}
                      onChange={(e) => setNewTrackingNumber(e.target.value)}
                    />
                    <Button 
                      className="w-full mt-2" 
                      onClick={handleAddTracking}
                      disabled={!newTrackingNumber.trim()}
                    >
                      Add Tracking
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Order Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>${order.total_amount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>
                <div className="flex justify-between font-bold text-lg pt-2 border-t">
                  <span>Total</span>
                  <span>${order.total_amount.toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Order Actions */}
          <Card>
            <CardHeader>
              <CardTitle>Order Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Select 
                  value={order.status} 
                  onValueChange={handleStatusChange}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {getStatusOptions(order.status).map(option => (
                      <SelectItem key={option.value} value={option.value}>
                        Update to: {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                {order.status === 'pending_payment' && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-md p-3 mt-2">
                    <div className="flex">
                      <AlertCircle className="h-5 w-5 text-yellow-600 mr-2 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-yellow-700">
                        This order is pending payment. Please confirm payment before changing status.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}