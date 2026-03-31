import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CreditCard, Truck, Lock } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { useCartStore } from '@/store/cartStore';
import { formatPrice } from '@/data/products';
import { useToast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';
import { z } from 'zod';

const checkoutSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().min(10, 'Please enter a valid phone number').max(15),
  address: z.string().min(5, 'Please enter your full address').max(200),
  city: z.string().min(2, 'Please enter your city').max(100),
  province: z.string().min(2, 'Please select your province').max(100),
  postalCode: z.string().min(4, 'Please enter a valid postal code').max(10),
});

type CheckoutForm = z.infer<typeof checkoutSchema>;

const provinces = [
  'Eastern Cape',
  'Free State',
  'Gauteng',
  'KwaZulu-Natal',
  'Limpopo',
  'Mpumalanga',
  'North West',
  'Northern Cape',
  'Western Cape',
];

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { items, getSubtotal, getShipping, getTotal, clearCart } = useCartStore();
  const [isProcessing, setIsProcessing] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutForm, string>>>({});
  
  const [formData, setFormData] = useState<CheckoutForm>({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    province: '',
    postalCode: '',
  });

  const subtotal = getSubtotal();
  const shipping = getShipping();
  const total = getTotal();

  if (items.length === 0) {
    return (
      <Layout>
        <div className="container-luxury py-16 text-center">
          <h1 className="heading-section mb-4">Your Cart is Empty</h1>
          <p className="text-muted-foreground mb-8">
            Add some products to your cart before checking out.
          </p>
          <Button asChild>
            <a href="/products">Browse Products</a>
          </Button>
        </div>
      </Layout>
    );
  }

  const handleInputChange = (field: keyof CheckoutForm, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setErrors({});

    try {
      const validatedData = checkoutSchema.parse(formData);
      
      // Simulate order creation
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Generate order number
      const orderNumber = `PRV-${Date.now().toString(36).toUpperCase()}`;
      
      // Clear cart and redirect to confirmation
      clearCart();
      
      toast({
        title: "Order Placed Successfully!",
        description: `Your order number is ${orderNumber}`,
      });
      
      navigate(`/order-confirmation?order=${orderNumber}&email=${encodeURIComponent(validatedData.email)}`);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Partial<Record<keyof CheckoutForm, string>> = {};
        error.errors.forEach(err => {
          if (err.path[0]) {
            newErrors[err.path[0] as keyof CheckoutForm] = err.message;
          }
        });
        setErrors(newErrors);
      } else {
        toast({
          title: "Error",
          description: "Something went wrong. Please try again.",
          variant: "destructive",
        });
      }
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <Layout hideFooter>
      <div className="min-h-screen bg-background">
        <div className="container-luxury py-8">
          {/* Back Button */}
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Cart
          </button>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Checkout Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h1 className="heading-section mb-8">Checkout</h1>

              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Contact Information */}
                <div>
                  <h2 className="font-serif text-lg font-medium mb-4">Contact Information</h2>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className={errors.name ? 'border-destructive' : ''}
                        placeholder="Enter your full name"
                      />
                      {errors.name && <p className="text-sm text-destructive mt-1">{errors.name}</p>}
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          className={errors.email ? 'border-destructive' : ''}
                          placeholder="your@email.com"
                        />
                        {errors.email && <p className="text-sm text-destructive mt-1">{errors.email}</p>}
                      </div>
                      <div>
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          className={errors.phone ? 'border-destructive' : ''}
                          placeholder="+27 12 345 6789"
                        />
                        {errors.phone && <p className="text-sm text-destructive mt-1">{errors.phone}</p>}
                      </div>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Delivery Address */}
                <div>
                  <h2 className="font-serif text-lg font-medium mb-4">Delivery Address</h2>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="address">Street Address *</Label>
                      <Input
                        id="address"
                        value={formData.address}
                        onChange={(e) => handleInputChange('address', e.target.value)}
                        className={errors.address ? 'border-destructive' : ''}
                        placeholder="123 Main Street, Apartment 4B"
                      />
                      {errors.address && <p className="text-sm text-destructive mt-1">{errors.address}</p>}
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="city">City *</Label>
                        <Input
                          id="city"
                          value={formData.city}
                          onChange={(e) => handleInputChange('city', e.target.value)}
                          className={errors.city ? 'border-destructive' : ''}
                          placeholder="Johannesburg"
                        />
                        {errors.city && <p className="text-sm text-destructive mt-1">{errors.city}</p>}
                      </div>
                      <div>
                        <Label htmlFor="province">Province *</Label>
                        <select
                          id="province"
                          value={formData.province}
                          onChange={(e) => handleInputChange('province', e.target.value)}
                          className={`flex h-10 w-full rounded-md border bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                            errors.province ? 'border-destructive' : 'border-input'
                          }`}
                        >
                          <option value="">Select province</option>
                          {provinces.map((province) => (
                            <option key={province} value={province}>
                              {province}
                            </option>
                          ))}
                        </select>
                        {errors.province && <p className="text-sm text-destructive mt-1">{errors.province}</p>}
                      </div>
                    </div>
                    <div className="max-w-[200px]">
                      <Label htmlFor="postalCode">Postal Code *</Label>
                      <Input
                        id="postalCode"
                        value={formData.postalCode}
                        onChange={(e) => handleInputChange('postalCode', e.target.value)}
                        className={errors.postalCode ? 'border-destructive' : ''}
                        placeholder="2000"
                      />
                      {errors.postalCode && <p className="text-sm text-destructive mt-1">{errors.postalCode}</p>}
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Payment Info */}
                <div>
                  <h2 className="font-serif text-lg font-medium mb-4">Payment</h2>
                  <div className="bg-secondary/50 rounded-lg p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <CreditCard className="h-5 w-5 text-muted-foreground" />
                      <span className="font-medium">Secure Payment Gateway</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      You will be redirected to our secure payment partner (PayFast/Yoco) to complete your payment after placing the order.
                    </p>
                  </div>
                </div>

                {/* Mobile Order Summary */}
                <div className="lg:hidden">
                  <OrderSummary items={items} subtotal={subtotal} shipping={shipping} total={total} />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full btn-luxury text-primary-foreground relative z-10"
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <>Processing...</>
                  ) : (
                    <>
                      <Lock className="h-4 w-4 mr-2" />
                      Place Order — {formatPrice(total)}
                    </>
                  )}
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  By placing this order, you agree to our Terms of Service and Privacy Policy.
                </p>
              </form>
            </motion.div>

            {/* Order Summary - Desktop */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="hidden lg:block"
            >
              <div className="sticky top-24">
                <OrderSummary items={items} subtotal={subtotal} shipping={shipping} total={total} />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

interface OrderSummaryProps {
  items: { product: { id: string; name: string; images: string[]; price: number; volume?: string }; quantity: number }[];
  subtotal: number;
  shipping: number;
  total: number;
}

const OrderSummary = ({ items, subtotal, shipping, total }: OrderSummaryProps) => (
  <div className="bg-secondary/30 rounded-xl p-6 lg:p-8">
    <h2 className="font-serif text-lg font-medium mb-6">Order Summary</h2>
    
    <div className="space-y-4 mb-6">
      {items.map((item) => (
        <div key={item.product.id} className="flex gap-4">
          <div className="w-16 h-16 bg-muted rounded-lg overflow-hidden flex-shrink-0">
            <img
              src={item.product.images[0]}
              alt={item.product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-medium text-sm truncate">{item.product.name}</h4>
            {item.product.volume && (
              <p className="text-xs text-muted-foreground">{item.product.volume}</p>
            )}
            <p className="text-sm text-muted-foreground mt-1">Qty: {item.quantity}</p>
          </div>
          <span className="font-medium text-sm">
            {formatPrice(item.product.price * item.quantity)}
          </span>
        </div>
      ))}
    </div>

    <Separator className="my-4" />

    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">Subtotal</span>
        <span>{formatPrice(subtotal)}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">Shipping</span>
        <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
      </div>
    </div>

    <Separator className="my-4" />

    <div className="flex justify-between font-medium text-lg">
      <span>Total</span>
      <span>{formatPrice(total)}</span>
    </div>

    <div className="mt-6 pt-6 border-t border-border space-y-3">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Truck className="h-4 w-4" />
        <span>Estimated delivery: 3-5 business days</span>
      </div>
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Lock className="h-4 w-4" />
        <span>Secure checkout</span>
      </div>
    </div>
  </div>
);

export default CheckoutPage;
