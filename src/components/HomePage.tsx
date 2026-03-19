import { useState } from 'react';

interface HomePageProps {
  onNavigate: (page: 'home' | 'catalog') => void;
  onMenuOpen: () => void;
}

export default function HomePage({ onNavigate, onMenuOpen }: HomePageProps) {
  const [logoError, setLogoError] = useState(false);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <header className="p-4">
        <button
          type="button"
          onClick={onMenuOpen}
          className="bg-[#d32636] text-white px-4 py-2 rounded font-bold text-sm flex items-center gap-2 hover:bg-[#b91c2c] transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          MENU
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 pb-8">
        {/* Logo */}
        <div className="mb-12 animate-fadeIn">
          {logoError ? (
            <div className="w-[300px] h-[300px] md:w-[350px] md:h-[350px] flex items-center justify-center">
              <div className="text-center">
                <h1 className="text-5xl md:text-6xl font-bold italic text-[#d32636]" style={{ fontFamily: 'Georgia, serif' }}>
                  Piazza
                </h1>
                <p className="text-xl text-[#d32636] mt-2 tracking-widest">D'AMORE</p>
                <p className="text-sm text-[#d32636] mt-1 tracking-wider">PIZZA & PASTA</p>
              </div>
            </div>
          ) : (
            <img
              src="https://images.deliverymanager.gr/piazzadamore/logo/logo.webp"
              alt="Piazza d'amore"
              className="w-[300px] h-[300px] md:w-[350px] md:h-[350px] object-contain"
              onError={() => setLogoError(true)}
            />
          )}
        </div>

        {/* Action Buttons */}
        <div className="w-full max-w-md space-y-3">
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="w-full bg-[#d32636] text-white py-4 px-6 rounded font-bold hover:bg-[#b91c2c] transition-colors"
          >
            <div className="text-center">
              <div className="text-base">ΣΥΝΕΧΕΙΑ ΣΤΟΝ ΚΑΤΑΛΟΓΟ</div>
              <p className="text-sm font-normal opacity-90 mt-1">Take Away: Piazza d'amore</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className="w-full bg-[#d32636] text-white py-4 px-6 rounded font-bold hover:bg-[#b91c2c] transition-colors"
          >
            ΝΕΑ ΠΑΡΑΓΓΕΛΙΑ
          </button>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white py-6 px-4">
        <div className="flex flex-col items-center gap-4">
          {/* Payment Icons */}
          <div className="flex items-center gap-3">
            <div className="bg-white border border-gray-200 rounded px-2 py-1">
              <span className="text-xs font-bold text-[#1a1f71]">VISA</span>
              <span className="text-[8px] text-[#1a1f71] block -mt-1">secure</span>
            </div>
            <div className="bg-white border border-gray-200 rounded px-2 py-1 flex items-center gap-1">
              <div className="w-4 h-4 bg-[#eb001b] rounded-full" />
              <div className="w-4 h-4 bg-[#f79e1b] rounded-full -ml-2" />
            </div>
            <div className="bg-white border border-gray-200 rounded px-2 py-1">
              <span className="text-xs font-bold text-[#00a0e4]">IRIS</span>
            </div>
          </div>

          {/* Login Button */}
          <button
            type="button"
            className="border-2 border-[#d32636] text-[#d32636] px-8 py-2 rounded font-medium hover:bg-[#d32636] hover:text-white transition-colors"
          >
            ΣΥΝΔΕΣΗ / ΕΓΓΡΑΦΗ
          </button>
        </div>
      </footer>
    </div>
  );
}
