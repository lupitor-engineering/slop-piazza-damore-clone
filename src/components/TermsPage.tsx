interface TermsPageProps {
  onMenuOpen: () => void;
  onBack: () => void;
}

export default function TermsPage({ onMenuOpen, onBack }: TermsPageProps) {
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

          <h1 className="font-bold text-lg text-gray-900">ΟΡΟΙ ΧΡΗΣΗΣ</h1>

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
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Όροι Χρήσης</h2>

          <div className="space-y-6 text-gray-600 text-sm leading-relaxed">
            <section>
              <h3 className="font-semibold text-gray-900 mb-2">1. Γενικοί Όροι</h3>
              <p>
                Η χρήση της εφαρμογής Piazza d'amore προϋποθέτει την αποδοχή των παρόντων όρων χρήσης.
                Η εταιρεία διατηρεί το δικαίωμα να τροποποιεί τους όρους αυτούς οποτεδήποτε.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-gray-900 mb-2">2. Παραγγελίες</h3>
              <p>
                Οι παραγγελίες πραγματοποιούνται μέσω της εφαρμογής και επιβεβαιώνονται από το κατάστημα.
                Η εταιρεία δεν ευθύνεται για τυχόν καθυστερήσεις λόγω ανωτέρας βίας.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-gray-900 mb-2">3. Τιμές</h3>
              <p>
                Οι τιμές που εμφανίζονται στην εφαρμογή περιλαμβάνουν ΦΠΑ.
                Η εταιρεία διατηρεί το δικαίωμα αλλαγής τιμών χωρίς προειδοποίηση.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-gray-900 mb-2">4. Πληρωμές</h3>
              <p>
                Αποδεκτοί τρόποι πληρωμής: μετρητά, πιστωτική/χρεωστική κάρτα.
                Όλες οι συναλλαγές είναι ασφαλείς.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-gray-900 mb-2">5. Ακυρώσεις</h3>
              <p>
                Ακύρωση παραγγελίας είναι δυνατή μόνο πριν την επιβεβαίωση από το κατάστημα.
                Μετά την επιβεβαίωση, δεν είναι δυνατή η ακύρωση.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-gray-900 mb-2">6. Προσωπικά Δεδομένα</h3>
              <p>
                Τα προσωπικά σας δεδομένα χρησιμοποιούνται αποκλειστικά για την εκτέλεση της παραγγελίας
                και δεν κοινοποιούνται σε τρίτους.
              </p>
            </section>

            <section>
              <h3 className="font-semibold text-gray-900 mb-2">7. Επικοινωνία</h3>
              <p>
                Για οποιαδήποτε απορία ή παράπονο, μπορείτε να επικοινωνήσετε μαζί μας
                στο τηλέφωνο 210 1234567 ή μέσω email.
              </p>
            </section>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200 text-xs text-gray-400 text-center">
            Τελευταία ενημέρωση: Μάρτιος 2026
          </div>
        </div>
      </main>
    </div>
  );
}
