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
  Search,
  Package,
  Eye,
  Calendar,
  User,
  DollarSign,
  Filter,
  MoreVertical,
  Truck,
  CheckCircle,
  XCircle,
  Clock
} from 'lucide-react';
import Link from 'next/link';
import { Order, OrderItem } from '@/types';
import { 
  getAllOrders,
  updateOrderStatus 
} from '@/lib/db/services';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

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

// Mock data for orders - in a real app this would come from the database
const mockOrders: Order[] = [
  {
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
  },
  {
    id: '2',
    user_id: 'user_456',
    status: 'processing',
    total_amount: 124.50,
    shipping_address: {
      street_address: '456 Oak Ave',
      city: 'Los Angeles',
      state_province: 'CA',
      postal_code: '90210',
      country: 'USA'
    },
    customer_email: 'customer2@example.com',
    created_at: '2025-01-20T14:45:00Z',
    updated_at: '2025-01-21T09:15:00Z'
  },
  {
    id: '3',
    user_id: undefined, // Guest order
    status: 'shipped',
    total_amount: 67.25,
    shipping_address: {
      street_address: '789 Pine St',
      city: 'Chicago',
      state_province: 'IL',
      postal_code: '60601',
      country: 'USA'
    },
    customer_email: 'guest@example.com',
    tracking_number: 'TRK123456789',
    created_at: '2025-01-25T11:30:00Z',
    updated_at: '2025-01-26T16:20:00Z'
  },
  {
    id: '4',
    user_id: 'user_789',
    status: 'delivered',
    total_amount: 156.75,
    shipping_address: {
      street_address: '321 Elm Blvd',
      city: 'Miami',
      state_province: 'FL',
      postal_code: '33101',
      country: 'USA'
    },
    customer_email: 'customer3@example.com',
    created_at: '2025-02-01T08:20:00Z',
    updated_at: '2025-02-05T14:10:00Z'
  },
  {
    id: '5',
    user_id: 'user_101',
    status: 'cancelled',
    total_amount: 45.99,
    shipping_address: {
      street_address: '654 Maple Ln',
      city: 'Seattle',
      state_province: 'WA',
      postal_code: '98101',
      country: 'USA'
    },
    customer_email: 'customer4@example.com',
    created_at: '2025-02-05T12:45:00Z',
    updated_at: '2025-02-06T10:30:00Z'
  }
];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>(mockOrders);
  const [filteredOrders, setFilteredOrders] = useState<Order[]>(mockOrders);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterDate, setFilterDate] = useState<string>('all');

  // Simulate loading data
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // In a real app, this would fetch from the database
        setOrders(mockOrders);
        setFilteredOrders(mockOrders);
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filter orders based on selections
  useEffect(() => {
    let result = [...orders];
    
    // Apply search filter
    if (searchQuery) {
      result = result.filter(order => 
        order.id.includes(searchQuery) ||
        order.customer_email.includes(searchQuery) ||
        (order.tracking_number && order.tracking_number.includes(searchQuery))
      );
    }
    
    // Apply status filter
    if (filterStatus !== 'all') {
      result = result.filter(order => order.status === filterStatus);
    }
    
    // Apply date filter
    if (filterDate !== 'all') {
      const now = new Date();
      if (filterDate === 'today') {
        result = result.filter(order => {
          const orderDate = new Date(order.created_at);
          return orderDate.toDateString() === now.toDateString();
        });
      } else if (filterDate === 'week') {
        const weekAgo = new Date();
        weekAgo.setDate(weekAgo.getDate() - 7);
        result = result.filter(order => {
          const orderDate = new Date(order.created_at);
          return orderDate >= weekAgo;
        });
      } else if (filterDate === 'month') {
        const monthAgo = new Date();
        monthAgo.setMonth(monthAgo.getMonth() - 1);
        result = result.filter(order => {
          const orderDate = new Date(order.created_at);
          return orderDate >= monthAgo;
        });
      }
    }
    
    setFilteredOrders(result);
  }, [orders, searchQuery, filterStatus, filterDate]);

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

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    try {
      // In a real app, this would call the updateOrderStatus function
      console.log(`Updating order ${orderId} to status ${newStatus}`);
      
      // Update the order in the local state
      setOrders(prevOrders => 
        prevOrders.map(order => 
          order.id === orderId 
            ? { ...order, status: newStatus as 'pending_payment' | 'processing' | 'shipped' | 'delivered' | 'cancelled', updated_at: new Date().toISOString() } 
            : order
        )
      );
    } catch (error) {
      console.error('Error updating order status:', error);
      alert('Error updating order status. Please try again.');
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 flex justify-center items-center h-64">
        <p>Loading orders...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Orders</h1>
          <p className="text-muted-foreground">Manage customer orders and payments</p>
        </div>
      </div>

      {/* Filters and Search */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search orders (ID, email, tracking #)..."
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
                <SelectItem value="pending_payment">Pending Payment</SelectItem>
                <SelectItem value="processing">Processing</SelectItem>
                <SelectItem value="shipped">Shipped</SelectItem>
                <SelectItem value="delivered">Delivered</SelectItem>
                <SelectItem value="cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterDate} onValueChange={setFilterDate}>
              <SelectTrigger>
                <SelectValue placeholder="Date Range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Time</SelectItem>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="week">Last 7 Days</SelectItem>
                <SelectItem value="month">Last 30 Days</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Orders List */}
      <div className="grid grid-cols-1 gap-6">
        {filteredOrders.map((order) => {
          const statusOptions = getStatusOptions(order.status);
          
          return (
            <Card key={order.id}>
              <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-4 mb-2">
                    <CardTitle className="text-xl">Order #{order.id}</CardTitle>
                    <Badge className={getStatusColor(order.status)}>
                      {getStatusIcon(order.status)}
                      {order.status.replace('_', ' ')}
                    </Badge>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      <span>{new Date(order.created_at).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center">
                      <User className="h-4 w-4 mr-1" />
                      <span>{order.customer_email}</span>
                    </div>
                    <div className="flex items-center">
                      <DollarSign className="h-4 w-4 mr-1" />
                      <span>${order.total_amount.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  <Link href={`/admin/orders/${order.id}`}>
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-1" />
                      View Details
                    </Button>
                  </Link>
                  
                  <Select 
                    value={order.status} 
                    onValueChange={(value) => handleStatusChange(order.id, value)}
                  >
                    <SelectTrigger className="w-[160px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {statusOptions.map(option => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Shipping Address</p>
                    <p className="font-medium">
                      {order.shipping_address.street_address}<br />
                      {order.shipping_address.city}, {order.shipping_address.state_province} {order.shipping_address.postal_code}<br />
                      {order.shipping_address.country}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Customer</p>
                    <p className="font-medium">
                      {order.customer_email}
                    </p>
                    {order.user_id && (
                      <p className="text-sm text-muted-foreground mt-1">
                        Registered User
                      </p>
                    )}
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Order Summary</p>
                    <div className="flex justify-between">
                      <span>Total:</span>
                      <span className="font-semibold">${order.total_amount.toFixed(2)}</span>
                    </div>
                    {order.tracking_number && (
                      <div className="mt-2">
                        <span className="text-sm text-muted-foreground">Tracking: </span>
                        <span className="font-medium">{order.tracking_number}</span>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredOrders.length === 0 && (
        <div className="text-center py-12">
          <Package className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-xl font-medium mb-2">No orders found</h3>
          <p className="text-muted-foreground">
            {searchQuery ? 'Try adjusting your search terms' : 'No orders to display'}
          </p>
        </div>
      )}
    </div>
  );
}