import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle, Package, Mail, ArrowRight } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const OrderConfirmationPage = () => {
  const [searchParams] = useSearchParams();
  const orderNumber = searchParams.get('order') || 'N/A';
  const email = searchParams.get('email') || '';

  return (
    <Layout>
      <div className="container-luxury py-16 lg:py-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>

          <h1 className="heading-section mb-4">Thank You for Your Order!</h1>
          <p className="text-muted-foreground text-lg mb-8">
            Your order has been placed successfully. We'll send you an email confirmation shortly.
          </p>

          <div className="bg-secondary/50 rounded-xl p-6 lg:p-8 mb-8">
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="text-left">
                <span className="label-caps text-muted-foreground block mb-2">Order Number</span>
                <p className="font-serif text-xl font-medium">{orderNumber}</p>
              </div>
              <div className="text-left">
                <span className="label-caps text-muted-foreground block mb-2">Confirmation Email</span>
                <p className="text-foreground">{email || 'Will be sent shortly'}</p>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 mb-8">
            <h3 className="font-serif text-lg font-medium mb-4">What's Next?</h3>
            <div className="space-y-4 text-left">
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Order Confirmation Email</p>
                  <p className="text-sm text-muted-foreground">
                    You'll receive an email with your order details and receipt.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Package className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Shipping Updates</p>
                  <p className="text-sm text-muted-foreground">
                    We'll notify you when your order ships with tracking information.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild>
              <Link to={`/track-order?order=${orderNumber}&email=${encodeURIComponent(email)}`}>
                Track Your Order
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/products">Continue Shopping</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </Layout>
  );
};

export default OrderConfirmationPage;
