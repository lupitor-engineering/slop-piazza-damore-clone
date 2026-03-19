import { useCart } from '../store/cartStore.tsx';

interface CartSidebarProps {
  onCheckout: () => void;
}

export default function CartSidebar({ onCheckout }: CartSidebarProps) {
  const { items, total, updateQuantity, removeItem, orderType, setOrderType } = useCart();

  return (
    <div className="bg-white h-full flex flex-col border-l border-gray-200">
      {/* Order Type Toggle */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex rounded-full bg-gray-100 p-1">
          <button
            type="button"
            onClick={() => setOrderType('delivery')}
            className={`flex-1 py-2 px-4 rounded-full text-sm font-medium transition-colors ${
              orderType === 'delivery'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600'
            }`}
          >
            Delivery
          </button>
          <button
            type="button"
            onClick={() => setOrderType('takeaway')}
            className={`flex-1 py-2 px-4 rounded-full text-sm font-medium transition-colors ${
              orderType === 'takeaway'
                ? 'bg-[#d32636] text-white'
                : 'text-gray-600'
            }`}
          >
            Take Away
          </button>
        </div>
      </div>

      {/* Store Info */}
      <div className="p-4 border-b border-gray-100">
        <div className="flex items-start gap-3">
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900">Piazza d'amore</h3>
            <p className="text-sm text-gray-500 mt-1">Πλ. 28ης Οκτωβρίου 8, Ηράκλειο</p>
          </div>
          <div className="w-8 h-8 bg-[#d32636] rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Cart Items */}
      <div className="flex-1 overflow-y-auto p-4">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="w-24 h-24 mb-4 opacity-50">
              <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
                <ellipse cx="50" cy="75" rx="35" ry="8" fill="#e0e0e0" />
                <path
                  d="M25 35 C25 25, 75 25, 75 35 L75 55 C75 70, 25 70, 25 55 Z"
                  fill="#d0d0d0"
                  stroke="#bbb"
                  strokeWidth="2"
                />
                <ellipse cx="50" cy="35" rx="25" ry="10" fill="#e8e8e8" stroke="#bbb" strokeWidth="2" />
                <path d="M50 15 L50 25" stroke="#bbb" strokeWidth="3" strokeLinecap="round" />
                <circle cx="50" cy="12" r="4" fill="#bbb" />
              </svg>
            </div>
            <p className="text-gray-500 font-medium">Το καλάθι σας είναι άδειο!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.id} className="flex items-center gap-3 bg-gray-50 rounded-lg p-3">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 text-sm">{item.name}</h4>
                  <p className="text-[#d32636] font-semibold text-sm mt-1">
                    {(item.price * item.quantity).toFixed(2)}€
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-7 h-7 rounded-full bg-white border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                  >
                    <span className="text-gray-600 text-lg leading-none">-</span>
                  </button>
                  <span className="w-6 text-center font-medium">{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-7 h-7 rounded-full bg-white border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                  >
                    <span className="text-gray-600 text-lg leading-none">+</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="ml-2 text-gray-400 hover:text-red-500"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Total & Checkout */}
      {items.length > 0 && (
        <div className="p-4 border-t border-gray-200">
          <div className="flex justify-between items-center mb-4">
            <span className="font-semibold text-gray-900">Σύνολο:</span>
            <span className="text-xl font-bold text-[#d32636]">{total.toFixed(2)}€</span>
          </div>
        </div>
      )}

      {/* Continue Button */}
      <div className="p-4 pt-0">
        <button
          type="button"
          onClick={onCheckout}
          className="w-full bg-[#d32636] text-white py-3 rounded font-bold hover:bg-[#b91c2c] transition-colors"
        >
          ΣΥΝΕΧΕΙΑ
        </button>
      </div>
    </div>
  );
}
