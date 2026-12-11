import { MousePointerClick } from 'lucide-react'

const thingsToTry = [
  { tab: 'discover', text: 'Φίλτραρε τις προτάσεις (Project ή Διάβασμα, μάθημα, «Ξέρει») και στείλε αίτημα.' },
  { tab: 'discover', text: 'Πάτα «Γιατί αυτή η πρόταση;» για να δεις από πού βγαίνει το ποσοστό.' },
  { tab: 'profile', text: 'Άλλαξε τι ψάχνεις, μαθήματα ή ώρες και δες τα ποσοστά να αλλάζουν αμέσως.' },
  { tab: 'requests', text: 'Αποδέξου ένα αίτημα, ξεκίνα τη Συνομιλία και αξιολόγησε τη συνεργασία.' },
  { tab: 'ml', text: 'Δες με απλά λόγια πώς δουλεύει ο αλγόριθμος. Το φεγγάρι πάνω δεξιά αλλάζει θέμα.' },
]

// Short introduction next to the phone. Only on large screens.
function DesktopIntro({ onNavigate }) {
  return (
    <aside className="hidden max-w-sm lg:block">
      <p className="text-sm font-semibold text-indigo-600">HW2 · Έκδοση 2</p>
      <h1 className="mt-2 text-4xl font-bold text-gray-900">StudyBuddy Matcher</h1>
      <p className="mt-4 text-gray-600">
        Βρες συμφοιτητή για εργασίες και διάβασμα που ξέρει όσα σου λείπουν. Ένα σύστημα συστάσεων υπολογίζει το
        ταίριασμα από τις δεξιότητες, τα κοινά μαθήματα, τις ώρες διαβάσματος και τον στόχο βαθμού.
      </p>

      <h2 className="mt-8 flex items-center gap-2 font-semibold text-gray-900">
        <MousePointerClick size={18} /> Δοκίμασε
      </h2>
      <ol className="mt-3 space-y-2">
        {thingsToTry.map((item, index) => (
          <li key={item.text}>
            <button
              type="button"
              onClick={() => onNavigate(item.tab)}
              className="flex w-full cursor-pointer gap-3 rounded-xl p-2 text-left text-sm text-gray-700 hover:bg-white/70 dark:hover:bg-white/10"
            >
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
                {index + 1}
              </span>
              {item.text}
            </button>
          </li>
        ))}
      </ol>

      <p className="mt-8 text-xs text-gray-500">
        Οι φοιτητές είναι φανταστικοί και η εφαρμογή δεν έχει backend. Τα ποσοστά όμως υπολογίζονται ζωντανά από τα
        προφίλ.
      </p>
    </aside>
  )
}

export default DesktopIntro
