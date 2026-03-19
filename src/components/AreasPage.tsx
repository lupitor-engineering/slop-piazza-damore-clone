interface AreasPageProps {
  onMenuOpen: () => void;
  onBack: () => void;
}

export default function AreasPage({ onMenuOpen, onBack }: AreasPageProps) {
  const areas = [
    { name: 'Νέο Ηράκλειο', deliveryTime: '25-35 λεπτά', minOrder: '8.00€' },
    { name: 'Ηράκλειο', deliveryTime: '25-35 λεπτά', minOrder: '8.00€' },
    { name: 'Μαρούσι', deliveryTime: '30-40 λεπτά', minOrder: '10.00€' },
    { name: 'Κηφισιά', deliveryTime: '35-45 λεπτά', minOrder: '12.00€' },
    { name: 'Πεύκη', deliveryTime: '30-40 λεπτά', minOrder: '10.00€' },
    { name: 'Λυκόβρυση', deliveryTime: '25-35 λεπτά', minOrder: '8.00€' },
    { name: 'Μεταμόρφωση', deliveryTime: '30-40 λεπτά', minOrder: '10.00€' },
  ];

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

          <h1 className="font-bold text-lg text-gray-900">ΠΕΡΙΟΧΕΣ ΠΑΡΑΔΟΣΗΣ</h1>

          <button
            type="button"
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded"
          >
            <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 p-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="grid grid-cols-3 bg-[#d32636] text-white font-semibold text-sm">
              <div className="px-4 py-3">Περιοχή</div>
              <div className="px-4 py-3 text-center">Χρόνος</div>
              <div className="px-4 py-3 text-right">Ελάχιστη</div>
            </div>
            {areas.map((area, index) => (
              <div
                key={area.name}
                className={`grid grid-cols-3 text-sm ${
                  index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                }`}
              >
                <div className="px-4 py-3 font-medium text-gray-900">{area.name}</div>
                <div className="px-4 py-3 text-center text-gray-600">{area.deliveryTime}</div>
                <div className="px-4 py-3 text-right text-[#d32636] font-semibold">{area.minOrder}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 bg-white rounded-lg shadow-sm p-4">
            <div className="flex items-start gap-3">
              <svg className="w-5 h-5 text-[#d32636] mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-sm text-gray-600">
                Οι χρόνοι παράδοσης είναι ενδεικτικοί και μπορεί να διαφέρουν ανάλογα με τις συνθήκες κυκλοφορίας.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
