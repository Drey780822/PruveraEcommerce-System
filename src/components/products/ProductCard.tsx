import { Link } from 'react-router-dom';
import { ShoppingBag, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Product } from '@/types';
import { formatPrice } from '@/data/products';
import { useCartStore } from '@/store/cartStore';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export const ProductCard = ({ product, index = 0 }: ProductCardProps) => {
  const { addItem, openCart } = useCartStore();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem(product);
    openCart();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
    >
      <Link
        to={`/products/${product.id}`}
        className="group block product-card bg-card rounded-lg overflow-hidden"
      >
        {/* Image Container */}
        <div className="relative product-image-container aspect-[3/4] bg-muted">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover product-image"
          />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.isNew && (
              <span className="badge-new rounded-sm">New</span>
            )}
            {product.isSale && (
              <span className="badge-sale rounded-sm">Sale</span>
            )}
            {!product.inStock && (
              <span className="bg-muted text-muted-foreground text-xs font-medium px-2 py-0.5 uppercase tracking-wider rounded-sm">
                Out of Stock
              </span>
            )}
          </div>

          {/* Quick Add Button */}
          {product.inStock && (
            <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Button
                onClick={handleAddToCart}
                className="w-full btn-luxury text-primary-foreground relative z-10"
                size="sm"
              >
                <ShoppingBag className="h-4 w-4 mr-2" />
                Add to Bag
              </Button>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="mb-1">
            <span className="label-caps text-muted-foreground">
              {product.subcategory || product.category}
            </span>
          </div>
          
          <h3 className="heading-card text-foreground group-hover:text-primary transition-colors line-clamp-1">
            {product.name}
          </h3>
          
          {product.volume && (
            <p className="text-sm text-muted-foreground mt-1">{product.volume}</p>
          )}

          {/* Rating */}
          {product.rating && (
            <div className="flex items-center gap-1 mt-2">
              <Star className="h-3.5 w-3.5 fill-gold text-gold" />
              <span className="text-sm font-medium">{product.rating}</span>
              {product.reviewCount && (
                <span className="text-sm text-muted-foreground">
                  ({product.reviewCount})
                </span>
              )}
            </div>
          )}

          {/* Price */}
          <div className="flex items-center gap-2 mt-3">
            <span className="font-medium text-lg">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
};
