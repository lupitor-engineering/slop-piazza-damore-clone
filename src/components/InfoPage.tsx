interface InfoPageProps {
  onMenuOpen: () => void;
  onBack: () => void;
}

export default function InfoPage({ onMenuOpen, onBack }: InfoPageProps) {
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

          <h1 className="font-bold text-lg text-gray-900">ΠΛΗΡΟΦΟΡΙΕΣ</h1>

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
        <div className="max-w-2xl mx-auto space-y-6">
          {/* Store Info Card */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center gap-4 mb-4">
              <img
                src="https://ext.same-assets.com/3847792721/2833049745.webp"
                alt="Piazza d'amore"
                className="w-20 h-20 object-contain"
              />
              <div>
                <h2 className="text-xl font-bold text-gray-900">Piazza d'amore</h2>
                <p className="text-gray-500">Pizza & Pasta</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[#d32636] mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div>
                  <p className="font-medium text-gray-900">Διεύθυνση</p>
                  <p className="text-gray-500">Πλ. 28ης Οκτωβρίου 8, Νέο Ηράκλειο</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[#d32636] mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <div>
                  <p className="font-medium text-gray-900">Τηλέφωνο</p>
                  <p className="text-gray-500">210 1234567</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[#d32636] mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <p className="font-medium text-gray-900">Ωράριο</p>
                  <p className="text-gray-500">Δευτέρα - Κυριακή: 12:00 - 00:00</p>
                </div>
              </div>
            </div>
          </div>

          {/* Payment Methods */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="font-bold text-gray-900 mb-4">Τρόποι Πληρωμής</h3>
            <div className="flex items-center gap-4">
              <img
                src="https://ext.same-assets.com/3847792721/3315013589.png"
                alt="VISA"
                className="h-8 object-contain"
              />
              <img
                src="https://ext.same-assets.com/3847792721/1282249758.png"
                alt="Mastercard"
                className="h-8 object-contain"
              />
              <img
                src="https://ext.same-assets.com/3847792721/2468386960.png"
                alt="IRIS"
                className="h-8 object-contain"
              />
              <span className="text-gray-500 ml-2">Μετρητά</span>
            </div>
          </div>

          {/* About */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h3 className="font-bold text-gray-900 mb-4">Σχετικά με εμάς</h3>
            <p className="text-gray-600 leading-relaxed">
              Η Piazza d'amore είναι ένα ιταλικό εστιατόριο που προσφέρει αυθεντικές γεύσεις
              Ιταλίας. Με φρέσκα υλικά και παραδοσιακές συνταγές, δημιουργούμε πίτσες και
              ζυμαρικά που θα σας ταξιδέψουν στην καρδιά της Ιταλίας.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
