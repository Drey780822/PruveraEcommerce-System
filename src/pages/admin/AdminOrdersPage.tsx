import { useState } from 'react';
import { Search, Eye, MoreVertical } from 'lucide-react';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { formatPrice } from '@/data/products';
import { Order, OrderStatus } from '@/types';
import { useToast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';

// Mock orders data
const mockOrders: Order[] = [
  {
    id: '1',
    orderNumber: 'PRV-001',
    customer: {
      name: 'Sarah Johnson',
      email: 'sarah@example.com',
      phone: '+27 82 123 4567',
      address: '45 Main Road',
      city: 'Cape Town',
      province: 'Western Cape',
      postalCode: '8001',
    },
    items: [
      { productId: '1', productName: 'Velvet Rose & Oud', productImage: '/placeholder.svg', price: 2499, quantity: 1 },
      { productId: '5', productName: 'Radiance Vitamin C Serum', productImage: '/placeholder.svg', price: 899, quantity: 1 },
    ],
    subtotal: 3398,
    shipping: 0,
    total: 3398,
    status: 'pending',
    paymentStatus: 'pending',
    createdAt: new Date('2024-02-07T10:30:00'),
    updatedAt: new Date('2024-02-07T10:30:00'),
  },
  {
    id: '2',
    orderNumber: 'PRV-002',
    customer: {
      name: 'Michael Chen',
      email: 'michael@example.com',
      phone: '+27 83 234 5678',
      address: '123 Victoria Street',
      city: 'Johannesburg',
      province: 'Gauteng',
      postalCode: '2001',
    },
    items: [
      { productId: '2', productName: 'Midnight Jasmine', productImage: '/placeholder.svg', price: 1899, quantity: 1 },
    ],
    subtotal: 1899,
    shipping: 99,
    total: 1998,
    status: 'processing',
    paymentStatus: 'paid',
    createdAt: new Date('2024-02-07T08:15:00'),
    updatedAt: new Date('2024-02-07T09:00:00'),
  },
  {
    id: '3',
    orderNumber: 'PRV-003',
    customer: {
      name: 'Emma Williams',
      email: 'emma@example.com',
      phone: '+27 84 345 6789',
      address: '78 Beach Road',
      city: 'Durban',
      province: 'KwaZulu-Natal',
      postalCode: '4001',
    },
    items: [
      { productId: '11', productName: 'Royal Oud', productImage: '/placeholder.svg', price: 3499, quantity: 1 },
      { productId: '8', productName: 'Gentle Foaming Cleanser', productImage: '/placeholder.svg', price: 449, quantity: 2 },
    ],
    subtotal: 4397,
    shipping: 0,
    total: 4397,
    status: 'shipped',
    paymentStatus: 'paid',
    trackingNumber: 'ZA1234567890',
    createdAt: new Date('2024-02-06T14:20:00'),
    updatedAt: new Date('2024-02-07T06:00:00'),
  },
  {
    id: '4',
    orderNumber: 'PRV-004',
    customer: {
      name: 'David Brown',
      email: 'david@example.com',
      phone: '+27 85 456 7890',
      address: '12 Park Lane',
      city: 'Pretoria',
      province: 'Gauteng',
      postalCode: '0001',
    },
    items: [
      { productId: '5', productName: 'Radiance Vitamin C Serum', productImage: '/placeholder.svg', price: 899, quantity: 1 },
    ],
    subtotal: 899,
    shipping: 99,
    total: 998,
    status: 'delivered',
    paymentStatus: 'paid',
    createdAt: new Date('2024-02-05T11:45:00'),
    updatedAt: new Date('2024-02-07T12:00:00'),
  },
];

const statusColors: Record<OrderStatus, string> = {
  pending: 'bg-amber-100 text-amber-800',
  paid: 'bg-blue-100 text-blue-800',
  processing: 'bg-indigo-100 text-indigo-800',
  shipped: 'bg-purple-100 text-purple-800',
  delivered: 'bg-emerald-100 text-emerald-800',
  cancelled: 'bg-red-100 text-red-800',
};

const AdminOrdersPage = () => {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [orders, setOrders] = useState(mockOrders);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleStatusChange = (orderId: string, newStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, status: newStatus, updatedAt: new Date() } : o
      )
    );
    toast({
      title: 'Order updated',
      description: `Order status changed to ${newStatus}`,
    });
  };

  const handleViewOrder = (order: Order) => {
    setSelectedOrder(order);
    setIsDetailOpen(true);
  };

  return (
    <AdminLayout title="Orders" subtitle={`${filteredOrders.length} orders`}>
      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center mb-6">
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search orders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-40">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="processing">Processing</SelectItem>
              <SelectItem value="shipped">Shipped</SelectItem>
              <SelectItem value="delivered">Delivered</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Orders Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Card>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider py-3 px-6">
                      Order
                    </th>
                    <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider py-3 px-6">
                      Customer
                    </th>
                    <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider py-3 px-6">
                      Status
                    </th>
                    <th className="text-left text-xs font-medium text-muted-foreground uppercase tracking-wider py-3 px-6">
                      Payment
                    </th>
                    <th className="text-right text-xs font-medium text-muted-foreground uppercase tracking-wider py-3 px-6">
                      Total
                    </th>
                    <th className="text-right text-xs font-medium text-muted-foreground uppercase tracking-wider py-3 px-6">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map((order) => (
                    <tr key={order.id} className="border-b border-border last:border-0">
                      <td className="py-4 px-6">
                        <span className="font-medium block">{order.orderNumber}</span>
                        <span className="text-xs text-muted-foreground">
                          {order.createdAt.toLocaleDateString()}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span className="block">{order.customer.name}</span>
                        <span className="text-xs text-muted-foreground">
                          {order.customer.email}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <Select
                          value={order.status}
                          onValueChange={(value) =>
                            handleStatusChange(order.id, value as OrderStatus)
                          }
                        >
                          <SelectTrigger className="w-32 h-8">
                            <span
                              className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium capitalize ${
                                statusColors[order.status]
                              }`}
                            >
                              {order.status}
                            </span>
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="pending">Pending</SelectItem>
                            <SelectItem value="processing">Processing</SelectItem>
                            <SelectItem value="shipped">Shipped</SelectItem>
                            <SelectItem value="delivered">Delivered</SelectItem>
                            <SelectItem value="cancelled">Cancelled</SelectItem>
                          </SelectContent>
                        </Select>
                      </td>
                      <td className="py-4 px-6">
                        <span
                          className={`text-xs font-medium capitalize ${
                            order.paymentStatus === 'paid'
                              ? 'text-emerald-600'
                              : order.paymentStatus === 'failed'
                              ? 'text-destructive'
                              : 'text-muted-foreground'
                          }`}
                        >
                          {order.paymentStatus}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-right font-medium">
                        {formatPrice(order.total)}
                      </td>
                      <td className="py-4 px-6 text-right">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleViewOrder(order)}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Order Detail Dialog */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="font-serif">
              Order {selectedOrder?.orderNumber}
            </DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-6">
              {/* Customer Info */}
              <div>
                <h4 className="font-medium mb-2">Customer Information</h4>
                <div className="text-sm text-muted-foreground space-y-1">
                  <p>
                    <strong className="text-foreground">{selectedOrder.customer.name}</strong>
                  </p>
                  <p>{selectedOrder.customer.email}</p>
                  <p>{selectedOrder.customer.phone}</p>
                </div>
              </div>

              {/* Shipping Address */}
              <div>
                <h4 className="font-medium mb-2">Shipping Address</h4>
                <div className="text-sm text-muted-foreground">
                  <p>{selectedOrder.customer.address}</p>
                  <p>
                    {selectedOrder.customer.city}, {selectedOrder.customer.province}{' '}
                    {selectedOrder.customer.postalCode}
                  </p>
                </div>
              </div>

              {/* Order Items */}
              <div>
                <h4 className="font-medium mb-2">Order Items</h4>
                <div className="space-y-2">
                  {selectedOrder.items.map((item, index) => (
                    <div key={index} className="flex justify-between text-sm">
                      <span>
                        {item.productName} x {item.quantity}
                      </span>
                      <span className="font-medium">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                  <div className="border-t border-border pt-2 mt-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>{formatPrice(selectedOrder.subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Shipping</span>
                      <span>
                        {selectedOrder.shipping === 0
                          ? 'Free'
                          : formatPrice(selectedOrder.shipping)}
                      </span>
                    </div>
                    <div className="flex justify-between font-medium mt-2 pt-2 border-t border-border">
                      <span>Total</span>
                      <span>{formatPrice(selectedOrder.total)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tracking */}
              {selectedOrder.trackingNumber && (
                <div>
                  <h4 className="font-medium mb-2">Tracking Information</h4>
                  <p className="text-sm text-muted-foreground">
                    Tracking Number: <strong>{selectedOrder.trackingNumber}</strong>
                  </p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
};

export default AdminOrdersPage;
