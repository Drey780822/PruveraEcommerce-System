import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Shield, Sparkles, HeartHandshake } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Layout } from '@/components/layout/Layout';
import { ProductGrid } from '@/components/products/ProductGrid';
import { getFeaturedProducts, products } from '@/data/products';
import { motion } from 'framer-motion';
import heroBanner from '@/assets/hero-banner.jpg';
import categoryPerfumes from '@/assets/category-perfumes.jpg';
import categorySkincare from '@/assets/category-skincare.jpg';

const features = [
  {
    icon: Truck,
    title: 'Free Shipping',
    description: 'On orders over R1,500',
  },
  {
    icon: Shield,
    title: '100% Authentic',
    description: 'Genuine products only',
  },
  {
    icon: Sparkles,
    title: 'Premium Quality',
    description: 'Carefully curated selection',
  },
  {
    icon: HeartHandshake,
    title: 'Expert Support',
    description: 'Personalized assistance',
  },
];

const Index = () => {
  const featuredProducts = getFeaturedProducts().slice(0, 4);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 hero-gradient" />
        <div className="container-luxury relative">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[70vh] lg:min-h-[80vh] py-12 lg:py-0">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center lg:text-left order-2 lg:order-1"
            >
              <span className="label-caps text-muted-foreground mb-4 block">
                Premium Beauty & Fragrance
              </span>
              <h1 className="heading-display mb-6">
                Discover Your <br className="hidden sm:block" />
                <span className="text-gradient-gold">Signature Scent</span>
              </h1>
              <p className="body-large text-muted-foreground mb-8 max-w-lg mx-auto lg:mx-0">
                Curated collection of luxurious perfumes and premium skincare, 
                crafted for the discerning individual who appreciates elegance.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button size="lg" className="btn-luxury text-primary-foreground relative z-10" asChild>
                  <Link to="/products">
                    Shop Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to="/products?category=perfumes">Explore Fragrances</Link>
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="order-1 lg:order-2"
            >
              <div className="relative aspect-[4/3] lg:aspect-square max-w-lg mx-auto lg:max-w-none">
                <img
                  src={heroBanner}
                  alt="Luxury perfumes and skincare"
                  className="w-full h-full object-cover rounded-2xl shadow-large"
                />
                <div className="absolute -bottom-4 -right-4 w-24 h-24 md:w-32 md:h-32 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-center p-4 shadow-glow">
                  <span className="font-serif text-sm md:text-base font-medium leading-tight">
                    New Arrivals
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="border-y border-border bg-card">
        <div className="container-luxury py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-3 lg:gap-4"
              >
                <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
                  <feature.icon className="h-5 w-5 lg:h-6 lg:w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-medium text-sm lg:text-base">{feature.title}</h4>
                  <p className="text-xs lg:text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section-padding">
        <div className="container-luxury">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="heading-section mb-4">Shop by Category</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore our carefully curated collections of premium fragrances and skincare essentials
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {/* Perfumes Category */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Link
                to="/products?category=perfumes"
                className="group block relative overflow-hidden rounded-xl aspect-[4/3]"
              >
                <img
                  src={categoryPerfumes}
                  alt="Perfumes collection"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                  <span className="label-caps text-primary-foreground/80 mb-2 block">Collection</span>
                  <h3 className="font-serif text-2xl lg:text-3xl text-primary-foreground mb-4">Perfumes</h3>
                  <span className="inline-flex items-center text-primary-foreground font-medium text-sm group-hover:underline">
                    Shop Collection
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.div>

            {/* Skincare Category */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Link
                to="/products?category=skincare"
                className="group block relative overflow-hidden rounded-xl aspect-[4/3]"
              >
                <img
                  src={categorySkincare}
                  alt="Skincare collection"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                  <span className="label-caps text-primary-foreground/80 mb-2 block">Collection</span>
                  <h3 className="font-serif text-2xl lg:text-3xl text-primary-foreground mb-4">Skincare</h3>
                  <span className="inline-flex items-center text-primary-foreground font-medium text-sm group-hover:underline">
                    Shop Collection
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section-padding bg-secondary/30">
        <div className="container-luxury">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12"
          >
            <div>
              <h2 className="heading-section mb-2">Featured Products</h2>
              <p className="text-muted-foreground">Our most loved items</p>
            </div>
            <Button variant="outline" asChild>
              <Link to="/products">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>

          <ProductGrid products={featuredProducts} columns={4} />
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="section-padding hero-gradient">
        <div className="container-luxury">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto text-center"
          >
            <h2 className="heading-section mb-4">Join Our Community</h2>
            <p className="text-muted-foreground mb-8">
              Subscribe to receive exclusive offers, early access to new arrivals, and beauty tips from our experts.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 input-luxury"
              />
              <Button type="submit" className="btn-luxury text-primary-foreground relative z-10">
                Subscribe
              </Button>
            </form>
            <p className="text-xs text-muted-foreground mt-4">
              By subscribing, you agree to receive marketing emails. Unsubscribe anytime.
            </p>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
