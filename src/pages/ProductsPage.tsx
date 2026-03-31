import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { ProductGrid } from '@/components/products/ProductGrid';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Checkbox } from '@/components/ui/checkbox';
import { products, searchProducts } from '@/data/products';
import { motion } from 'framer-motion';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name' | 'newest';

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name', label: 'Name: A to Z' },
];

const ProductsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const category = searchParams.get('category') as 'perfumes' | 'skincare' | null;
  const searchQuery = searchParams.get('search') || '';
  const sortBy = (searchParams.get('sort') as SortOption) || 'featured';
  const showSale = searchParams.get('sale') === 'true';
  const showNew = searchParams.get('new') === 'true';

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search
    if (searchQuery) {
      result = searchProducts(searchQuery);
    }

    // Category filter
    if (category) {
      result = result.filter(p => p.category === category);
    }

    // Sale filter
    if (showSale) {
      result = result.filter(p => p.isSale);
    }

    // New filter
    if (showNew) {
      result = result.filter(p => p.isNew);
    }

    // Sorting
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'featured':
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return result;
  }, [category, searchQuery, sortBy, showSale, showNew]);

  const updateFilter = (key: string, value: string | null) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  const clearFilters = () => {
    setSearchParams({});
  };

  const activeFiltersCount = [category, showSale, showNew, searchQuery].filter(Boolean).length;

  const pageTitle = category
    ? category === 'perfumes'
      ? 'Perfumes'
      : 'Skincare'
    : 'All Products';

  return (
    <Layout>
      <div className="container-luxury py-8 lg:py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="heading-section mb-2">{pageTitle}</h1>
          <p className="text-muted-foreground">
            {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
          </p>
        </motion.div>

        {/* Filters Bar */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center mb-8 pb-6 border-b border-border">
          <div className="flex gap-3 items-center w-full sm:w-auto">
            {/* Mobile Filter Button */}
            <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" className="lg:hidden">
                  <SlidersHorizontal className="h-4 w-4 mr-2" />
                  Filters
                  {activeFiltersCount > 0 && (
                    <span className="ml-2 h-5 w-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
                      {activeFiltersCount}
                    </span>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <SheetHeader>
                  <SheetTitle className="font-serif">Filters</SheetTitle>
                </SheetHeader>
                <div className="py-6 space-y-6">
                  <FilterContent
                    category={category}
                    showSale={showSale}
                    showNew={showNew}
                    updateFilter={updateFilter}
                  />
                </div>
              </SheetContent>
            </Sheet>

            {/* Search Input */}
            <div className="flex-1 sm:flex-initial sm:w-64">
              <Input
                type="search"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => updateFilter('search', e.target.value || null)}
                className="input-luxury"
              />
            </div>
          </div>

          {/* Sort */}
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <Select value={sortBy} onValueChange={(value) => updateFilter('sort', value)}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Active Filters */}
        {activeFiltersCount > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {category && (
              <FilterTag
                label={category === 'perfumes' ? 'Perfumes' : 'Skincare'}
                onRemove={() => updateFilter('category', null)}
              />
            )}
            {showSale && (
              <FilterTag label="On Sale" onRemove={() => updateFilter('sale', null)} />
            )}
            {showNew && (
              <FilterTag label="New Arrivals" onRemove={() => updateFilter('new', null)} />
            )}
            {searchQuery && (
              <FilterTag label={`"${searchQuery}"`} onRemove={() => updateFilter('search', null)} />
            )}
            <button
              onClick={clearFilters}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors underline"
            >
              Clear all
            </button>
          </div>
        )}

        {/* Products Grid with Sidebar */}
        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-56 flex-shrink-0">
            <div className="sticky top-24 space-y-6">
              <FilterContent
                category={category}
                showSale={showSale}
                showNew={showNew}
                updateFilter={updateFilter}
              />
            </div>
          </aside>

          {/* Products */}
          <div className="flex-1">
            <ProductGrid products={filteredProducts} columns={3} />
          </div>
        </div>
      </div>
    </Layout>
  );
};

interface FilterContentProps {
  category: string | null;
  showSale: boolean;
  showNew: boolean;
  updateFilter: (key: string, value: string | null) => void;
}

const FilterContent = ({ category, showSale, showNew, updateFilter }: FilterContentProps) => {
  return (
    <>
      {/* Categories */}
      <div>
        <h4 className="font-medium mb-3">Category</h4>
        <div className="space-y-2">
          <button
            onClick={() => updateFilter('category', null)}
            className={`block text-sm transition-colors ${
              !category ? 'text-primary font-medium' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            All Products
          </button>
          <button
            onClick={() => updateFilter('category', 'perfumes')}
            className={`block text-sm transition-colors ${
              category === 'perfumes' ? 'text-primary font-medium' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Perfumes
          </button>
          <button
            onClick={() => updateFilter('category', 'skincare')}
            className={`block text-sm transition-colors ${
              category === 'skincare' ? 'text-primary font-medium' : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Skincare
          </button>
        </div>
      </div>

      <div className="h-px bg-border" />

      {/* Quick Filters */}
      <div>
        <h4 className="font-medium mb-3">Quick Filters</h4>
        <div className="space-y-3">
          <label className="flex items-center gap-3 cursor-pointer">
            <Checkbox
              checked={showNew}
              onCheckedChange={(checked) => updateFilter('new', checked ? 'true' : null)}
            />
            <span className="text-sm">New Arrivals</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer">
            <Checkbox
              checked={showSale}
              onCheckedChange={(checked) => updateFilter('sale', checked ? 'true' : null)}
            />
            <span className="text-sm">On Sale</span>
          </label>
        </div>
      </div>
    </>
  );
};

interface FilterTagProps {
  label: string;
  onRemove: () => void;
}

const FilterTag = ({ label, onRemove }: FilterTagProps) => (
  <span className="inline-flex items-center gap-1 px-3 py-1 bg-secondary rounded-full text-sm">
    {label}
    <button onClick={onRemove} className="hover:text-primary transition-colors">
      <X className="h-3 w-3" />
    </button>
  </span>
);

export default ProductsPage;
