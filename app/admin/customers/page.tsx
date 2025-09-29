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
  User,
  Mail,
  Calendar,
  Package,
  Filter
} from 'lucide-react';
import { UserProfile } from '@/types';

// Mock data for customers - in a real app this would come from the database
const mockCustomers: UserProfile[] = [
  {
    user_id: 'user_123',
    full_name: 'John Doe',
    role: 'customer',
    created_at: '2025-01-15T10:30:00Z'
  },
  {
    user_id: 'user_456',
    full_name: 'Jane Smith',
    role: 'customer',
    created_at: '2025-01-20T14:45:00Z'
  },
  {
    user_id: 'user_789',
    full_name: 'Robert Johnson',
    role: 'customer',
    created_at: '2025-01-25T11:30:00Z'
  },
  {
    user_id: 'user_101',
    full_name: 'Emily Davis',
    role: 'customer',
    created_at: '2025-02-01T08:20:00Z'
  },
  {
    user_id: 'user_202',
    full_name: 'Michael Wilson',
    role: 'admin',
    created_at: '2025-02-05T12:45:00Z'
  }
];

export default function AdminCustomersPage() {
  const [customers, setCustomers] = useState<UserProfile[]>(mockCustomers);
  const [filteredCustomers, setFilteredCustomers] = useState<UserProfile[]>(mockCustomers);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [filterRole, setFilterRole] = useState<string>('all');

  // Simulate loading data
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // In a real app, this would fetch from the database
        setCustomers(mockCustomers);
        setFilteredCustomers(mockCustomers);
      } catch (error) {
        console.error('Error fetching customers:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Filter customers based on selections
  useEffect(() => {
    let result = [...customers];
    
    // Apply search filter
    if (searchQuery) {
      result = result.filter(customer => 
        customer.full_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        customer.user_id.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    
    // Apply role filter
    if (filterRole !== 'all') {
      result = result.filter(customer => customer.role === filterRole);
    }
    
    setFilteredCustomers(result);
  }, [customers, searchQuery, filterRole]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 flex justify-center items-center h-64">
        <p>Loading customers...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold">Customers</h1>
          <p className="text-muted-foreground">Manage customer accounts and information</p>
        </div>
      </div>

      {/* Filters and Search */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search customers..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>
            
            <Select value={filterRole} onValueChange={setFilterRole}>
              <SelectTrigger>
                <SelectValue placeholder="Role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                <SelectItem value="customer">Customer</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Customers List */}
      <div className="grid grid-cols-1 gap-6">
        {filteredCustomers.map((customer) => (
          <Card key={customer.user_id}>
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-amber-100 p-3 rounded-full">
                  <User className="h-6 w-6 text-amber-600" />
                </div>
                <div>
                  <CardTitle className="text-xl">{customer.full_name}</CardTitle>
                  <div className="flex items-center mt-1 text-sm text-muted-foreground">
                    <Mail className="h-4 w-4 mr-1" />
                    <span>{customer.user_id}</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <Badge variant={customer.role === 'admin' ? 'default' : 'secondary'}>
                  {customer.role}
                </Badge>
                <div className="flex items-center mt-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span>Joined {new Date(customer.created_at).toLocaleDateString()}</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">User ID</p>
                  <p className="font-medium font-mono text-sm">{customer.user_id}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Account Type</p>
                  <p className="font-medium capitalize">{customer.role}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Member Since</p>
                  <p className="font-medium">{new Date(customer.created_at).toLocaleDateString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredCustomers.length === 0 && (
        <div className="text-center py-12">
          <User className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-xl font-medium mb-2">No customers found</h3>
          <p className="text-muted-foreground">
            {searchQuery ? 'Try adjusting your search terms' : 'No customers to display'}
          </p>
        </div>
      )}
    </div>
  );
}