import { useState, useRef } from 'react';
import { categories, menuItems, type MenuItem } from '../data/menuData';
import { useCart } from '../store/cartStore.tsx';
import CartSidebar from './CartSidebar';

interface CatalogPageProps {
  onMenuOpen: () => void;
}



export default function CatalogPage({ onMenuOpen }: CatalogPageProps) {
  const [selectedCategory, setSelectedCategory] = useState(categories[0].id);
  const [showMobileCart, setShowMobileCart] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const categoryRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const { addItem, itemCount } = useCart();

  const scrollToCategory = (categoryId: string) => {
    setSelectedCategory(categoryId);
    const element = categoryRefs.current[categoryId];
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAddItem = (item: MenuItem) => {
    addItem(item);
  };

  const getItemImage = (item: MenuItem): string | undefined => {
    return item.image;
  };

  // Group items by category
  const itemsByCategory = categories.map((cat) => ({
    ...cat,
    items: menuItems.filter((item) => item.category === cat.id),
  }));

  // Filter items by search
  const filteredCategories = searchQuery
    ? itemsByCategory.map(cat => ({
        ...cat,
        items: cat.items.filter(item =>
          item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.description.toLowerCase().includes(searchQuery.toLowerCase())
        )
      })).filter(cat => cat.items.length > 0)
    : itemsByCategory;

  return (
    <div className="min-h-screen bg-[#fbfbfb] flex flex-col">
      {/* Header */}
      <header className="bg-white sticky top-0 z-30 shadow-sm">
        <div className="flex items-center justify-between px-4 py-3">
          <button
            type="button"
            onClick={onMenuOpen}
            className="p-2 hover:bg-gray-100 rounded"
          >
            <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Logo */}
          <div className="flex items-center">
            <span className="text-2xl font-bold italic text-[#d32636]" style={{ fontFamily: 'Georgia, serif' }}>
              Piazza
            </span>
          </div>

          <button
            type="button"
            onClick={() => setShowSearch(!showSearch)}
            className="p-2 hover:bg-gray-100 rounded"
          >
            <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>

        {/* Search Bar */}
        {showSearch && (
          <div className="px-4 pb-3">
            <input
              type="text"
              placeholder="Αναζήτηση..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-[#d32636]"
            />
          </div>
        )}

        {/* Category Tabs */}
        <div className="overflow-x-auto hide-scrollbar border-t border-gray-100">
          <div className="flex px-4 py-3 gap-2 min-w-max">
            {categories.map((category) => (
              <button
                type="button"
                key={category.id}
                onClick={() => scrollToCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-[#d32636] text-white'
                    : 'bg-white text-gray-700 border border-gray-200 hover:border-[#d32636]'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1">
        {/* Menu Items */}
        <main className="flex-1 overflow-y-auto pb-24 lg:pb-8">
          <div className="max-w-3xl mx-auto px-4 py-6">
            {filteredCategories.map((category) => (
              <div
                key={category.id}
                ref={(el) => { categoryRefs.current[category.id] = el; }}
                className="mb-8"
              >
                <h2 className="text-xl font-bold text-[#d32636] mb-4 pb-2 border-b-2 border-[#d32636]">
                  {category.name}
                </h2>
                <div className="space-y-4">
                  {category.items.map((item) => {
                    const image = getItemImage(item);
                    return (
                      <button
                        type="button"
                        key={item.id}
                        onClick={() => setSelectedItem(item)}
                        className="w-full bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-4 flex gap-4 text-left"
                      >
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{item.name}</h3>
                          <p className="text-sm text-gray-500 mt-1 line-clamp-2">{item.description}</p>
                          <p className="text-[#d32636] font-bold mt-2">{item.price.toFixed(2)}€</p>
                        </div>
                        {image && (
                          <div className="w-28 h-28 flex-shrink-0">
                            <img
                              src={image}
                              alt={item.name}
                              className="w-full h-full object-cover rounded-lg"
                              onError={(e) => {
                                (e.target as HTMLImageElement).style.display = 'none';
                              }}
                            />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </main>

        {/* Desktop Cart Sidebar */}
        <aside className="hidden lg:block w-80 sticky top-0 h-screen">
          <CartSidebar onCheckout={() => alert('Checkout functionality not implemented in this demo')} />
        </aside>
      </div>

      {/* Mobile Cart Button */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-20">
        <button
          type="button"
          onClick={() => setShowMobileCart(true)}
          className="w-full bg-[#d32636] text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          ΚΑΛΑΘΙ {itemCount > 0 && `(${itemCount})`}
        </button>
      </div>

      {/* Mobile Cart Overlay */}
      {showMobileCart && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setShowMobileCart(false)}
            onKeyDown={(e) => e.key === 'Escape' && setShowMobileCart(false)}
            role="button"
            tabIndex={0}
            aria-label="Close cart"
          />
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl max-h-[80vh] overflow-hidden">
            <div className="p-4 border-b border-gray-100 flex justify-between items-center">
              <h3 className="font-bold text-lg">Καλάθι</h3>
              <button
                type="button"
                onClick={() => setShowMobileCart(false)}
                className="p-2 hover:bg-gray-100 rounded"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="h-[60vh]">
              <CartSidebar onCheckout={() => {
                setShowMobileCart(false);
                alert('Checkout functionality not implemented in this demo');
              }} />
            </div>
          </div>
        </div>
      )}

      {/* Item Detail Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setSelectedItem(null)}
            onKeyDown={(e) => e.key === 'Escape' && setSelectedItem(null)}
            role="button"
            tabIndex={0}
            aria-label="Close modal"
          />
          <div className="relative bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            {getItemImage(selectedItem) && (
              <img
                src={getItemImage(selectedItem)}
                alt={selectedItem.name}
                className="w-full h-48 object-cover rounded-t-2xl"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            )}
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900">{selectedItem.name}</h3>
              <p className="text-gray-500 mt-2">{selectedItem.description}</p>
              <p className="text-2xl font-bold text-[#d32636] mt-4">{selectedItem.price.toFixed(2)}€</p>
              <button
                type="button"
                onClick={() => {
                  handleAddItem(selectedItem);
                  setSelectedItem(null);
                }}
                className="w-full mt-6 bg-[#d32636] text-white py-3 rounded-lg font-bold hover:bg-[#b91c2c] transition-colors"
              >
                ΠΡΟΣΘΗΚΗ ΣΤΟ ΚΑΛΑΘΙ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
