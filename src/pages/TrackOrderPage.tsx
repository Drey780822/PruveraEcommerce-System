import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Package, Truck, CheckCircle, Clock, MapPin } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { motion } from 'framer-motion';

// Mock order data
const mockOrder = {
  orderNumber: 'PRV-ABC123',
  status: 'shipped',
  placedAt: new Date('2024-02-01'),
  items: [
    { name: 'Velvet Rose & Oud', quantity: 1, price: 2499 },
    { name: 'Radiance Vitamin C Serum', quantity: 2, price: 899 },
  ],
  shipping: {
    name: 'John Doe',
    address: '123 Main Street, Sandton',
    city: 'Johannesburg',
    province: 'Gauteng',
    postalCode: '2196',
  },
  trackingNumber: 'ZA1234567890',
  estimatedDelivery: 'Feb 5-7, 2024',
};

const statusSteps = [
  { key: 'pending', label: 'Order Placed', icon: Clock },
  { key: 'processing', label: 'Processing', icon: Package },
  { key: 'shipped', label: 'Shipped', icon: Truck },
  { key: 'delivered', label: 'Delivered', icon: CheckCircle },
];

const getStatusIndex = (status: string) => {
  const statusOrder = ['pending', 'paid', 'processing', 'shipped', 'delivered'];
  const idx = statusOrder.indexOf(status);
  return idx >= 0 ? Math.min(idx, 3) : 0;
};

const TrackOrderPage = () => {
  const [searchParams] = useSearchParams();
  const [orderNumber, setOrderNumber] = useState(searchParams.get('order') || '');
  const [email, setEmail] = useState(searchParams.get('email') || '');
  const [order, setOrder] = useState<typeof mockOrder | null>(
    searchParams.get('order') ? mockOrder : null
  );
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsSearching(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (orderNumber.toUpperCase().startsWith('PRV-')) {
      setOrder({ ...mockOrder, orderNumber: orderNumber.toUpperCase() });
    } else {
      setError('Order not found. Please check your order number and email.');
      setOrder(null);
    }
    setIsSearching(false);
  };

  const currentStatusIndex = order ? getStatusIndex(order.status) : 0;

  return (
    <Layout>
      <div className="container-luxury py-12 lg:py-16">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="heading-section mb-4">Track Your Order</h1>
            <p className="text-muted-foreground">
              Enter your order number and email to check the status of your delivery.
            </p>
          </motion.div>

          {/* Search Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSearch}
            className="bg-card border border-border rounded-xl p-6 mb-8"
          >
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <div>
                <Label htmlFor="orderNumber">Order Number</Label>
                <Input
                  id="orderNumber"
                  value={orderNumber}
                  onChange={(e) => setOrderNumber(e.target.value)}
                  placeholder="PRV-XXXXXX"
                  required
                />
              </div>
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                />
              </div>
            </div>
            <Button type="submit" className="w-full" disabled={isSearching}>
              {isSearching ? (
                'Searching...'
              ) : (
                <>
                  <Search className="h-4 w-4 mr-2" />
                  Track Order
                </>
              )}
            </Button>
            {error && (
              <p className="text-sm text-destructive text-center mt-4">{error}</p>
            )}
          </motion.form>

          {/* Order Details */}
          {order && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Status Progress */}
              <div className="bg-card border border-border rounded-xl p-6">
                <h2 className="font-serif text-lg font-medium mb-6">Order Status</h2>
                
                <div className="relative">
                  {/* Progress Line */}
                  <div className="absolute top-4 left-4 right-4 h-0.5 bg-border" />
                  <div
                    className="absolute top-4 left-4 h-0.5 bg-primary transition-all duration-500"
                    style={{ width: `${(currentStatusIndex / 3) * 100}%` }}
                  />

                  {/* Steps */}
                  <div className="relative flex justify-between">
                    {statusSteps.map((step, index) => {
                      const isComplete = index <= currentStatusIndex;
                      const isCurrent = index === currentStatusIndex;
                      return (
                        <div key={step.key} className="flex flex-col items-center">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                              isComplete
                                ? 'bg-primary text-primary-foreground'
                                : 'bg-muted text-muted-foreground'
                            } ${isCurrent ? 'ring-2 ring-primary ring-offset-2' : ''}`}
                          >
                            <step.icon className="h-4 w-4" />
                          </div>
                          <span
                            className={`text-xs mt-2 text-center ${
                              isComplete ? 'text-foreground font-medium' : 'text-muted-foreground'
                            }`}
                          >
                            {step.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {order.trackingNumber && order.status === 'shipped' && (
                  <div className="mt-6 pt-6 border-t border-border">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-sm text-muted-foreground">Tracking Number</span>
                        <p className="font-medium">{order.trackingNumber}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-sm text-muted-foreground">Estimated Delivery</span>
                        <p className="font-medium">{order.estimatedDelivery}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Order Items */}
              <div className="bg-card border border-border rounded-xl p-6">
                <h2 className="font-serif text-lg font-medium mb-4">Order Details</h2>
                <div className="space-y-3">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex justify-between text-sm">
                      <span>
                        {item.name} x {item.quantity}
                      </span>
                      <span className="font-medium">R{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Shipping Address */}
              <div className="bg-card border border-border rounded-xl p-6">
                <h2 className="font-serif text-lg font-medium mb-4 flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                  Shipping Address
                </h2>
                <div className="text-sm text-muted-foreground space-y-1">
                  <p className="font-medium text-foreground">{order.shipping.name}</p>
                  <p>{order.shipping.address}</p>
                  <p>
                    {order.shipping.city}, {order.shipping.province} {order.shipping.postalCode}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default TrackOrderPage;
