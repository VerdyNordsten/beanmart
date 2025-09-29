'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Package,
  ShoppingCart,
  Users,
  DollarSign,
  TrendingUp,
  TrendingDown
} from 'lucide-react';

export default function AdminDashboard() {
  // Mock data - in a real app this would come from an API
  const stats = {
    totalSales: 24567.89,
    totalOrders: 142,
    newCustomers: 28,
    topProduct: 'Ethiopian Single Origin'
  };

  const recentOrders = [
    { id: '#ORD-001', customer: 'John Doe', total: 89.99, status: 'pending_payment' },
    { id: '#ORD-002', customer: 'Jane Smith', total: 124.50, status: 'processing' },
    { id: '#ORD-003', customer: 'Robert Johnson', total: 67.25, status: 'shipped' },
    { id: '#ORD-004', customer: 'Emily Davis', total: 45.99, status: 'delivered' },
    { id: '#ORD-005', customer: 'Michael Wilson', total: 156.75, status: 'pending_payment' },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sales</CardTitle>
            <DollarSign className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.totalSales.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+12% from last month</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <ShoppingCart className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalOrders}</div>
            <p className="text-xs text-muted-foreground">+8% from last month</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New Customers</CardTitle>
            <Users className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.newCustomers}</div>
            <p className="text-xs text-muted-foreground">+5% from last month</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Top Product</CardTitle>
            <Package className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold truncate">{stats.topProduct}</div>
            <p className="text-xs text-muted-foreground">Most sold item</p>
          </CardContent>
        </Card>
      </div>
      
      {/* Recent Orders & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between pb-4 border-b last:border-0 last:pb-0">
                  <div>
                    <p className="font-medium">{order.id}</p>
                    <p className="text-sm text-muted-foreground">{order.customer}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">${order.total.toFixed(2)}</p>
                    <p className={`text-xs px-2 py-1 rounded-full inline-block ${
                      order.status === 'delivered' ? 'bg-green-100 text-green-800' :
                      order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                      order.status === 'processing' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {order.status.replace('_', ' ')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span>Conversion Rate</span>
                <div className="flex items-center">
                  <span className="font-medium">4.2%</span>
                  <TrendingUp className="h-4 w-4 text-green-500 ml-1" />
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span>Avg. Order Value</span>
                <div className="flex items-center">
                  <span className="font-medium">$63.24</span>
                  <TrendingUp className="h-4 w-4 text-green-500 ml-1" />
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span>Cart Abandonment</span>
                <div className="flex items-center">
                  <span className="font-medium">68.2%</span>
                  <TrendingDown className="h-4 w-4 text-red-500 ml-1" />
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span>Return Rate</span>
                <div className="flex items-center">
                  <span className="font-medium">3.1%</span>
                  <TrendingDown className="h-4 w-4 text-green-500 ml-1" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}