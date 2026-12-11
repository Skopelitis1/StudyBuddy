import { useState } from 'react'
import { BookOpen, ChevronDown, Clock, FlaskConical, Info, Minus, Plus, Puzzle, RotateCcw, Target } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import { GOAL_RANGE } from '../data/recommender.js'

// Example for the "Skills" category. A is what the user NEEDS, B is what Alex KNOWS.
const skillNames = ['UI Design', 'React', 'Στατιστική', 'Java', 'Python']
const initialUserNeeds = [1.0, 0.8, 0.3, 0.1, 0.0]
const initialAlexKnows = [0.8, 0.7, 0.1, 0.2, 0.1]

const features = [
  { icon: Puzzle, title: 'Δεξιότητες', text: 'Ξέρει όσα σου λείπουν;' },
  { icon: BookOpen, title: 'Κοινά μαθήματα', text: 'Παρακολουθείτε τα ίδια;' },
  { icon: Clock, title: 'Ώρες διαβάσματος', text: 'Διαβάζετε τις ίδιες ώρες;' },
  { icon: Target, title: 'Στόχος βαθμού', text: 'Θέλετε παρόμοιο βαθμό;' },
]

function Step({ number, title, action, children }) {
  return (
    <section className="rounded-2xl bg-white p-4 ring-1 ring-gray-100">
      <div className="flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 font-semibold text-gray-900">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-bold text-white">
            {number}
          </span>
          {title}
        </h2>
        {action}
      </div>
      <div className="mt-3 space-y-3 text-sm text-gray-700">{children}</div>
    </section>
  )
}

function ValueStepper({ value, onChange, label }) {
  return (
    <div className="inline-flex items-center gap-1">
      <button
        type="button"
        onClick={() => onChange(-0.1)}
        aria-label={`Μείωση ${label}`}
        className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-sm bg-gray-100 text-gray-600 hover:bg-gray-200"
      >
        <Minus size={10} />
      </button>
      <span className="w-7 text-center font-mono">{value.toFixed(1)}</span>
      <button
        type="button"
        onClick={() => onChange(0.1)}
        aria-label={`Αύξηση ${label}`}
        className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-sm bg-gray-100 text-gray-600 hover:bg-gray-200"
      >
        <Plus size={10} />
      </button>
    </div>
  )
}

// Tab 4: how the recommender system works.
// V2: a plain-language summary first; the maths follow for whoever wants them.
function MLLogic({ user, students, onNavigate }) {
  const [userNeeds, setUserNeeds] = useState(initialUserNeeds)
  const [alexKnows, setAlexKnows] = useState(initialAlexKnows)
  const [showDetails, setShowDetails] = useState(false)

  const isModified =
    userNeeds.some((v, i) => v !== initialUserNeeds[i]) || alexKnows.some((v, i) => v !== initialAlexKnows[i])

  function adjustValue(vector, setVector, index, delta) {
    const next = [...vector]
    next[index] = Math.round(Math.min(1, Math.max(0, next[index] + delta)) * 10) / 10
    setVector(next)
  }

  function handleReset() {
    setUserNeeds(initialUserNeeds)
    setAlexKnows(initialAlexKnows)
  }

  const dotProduct = userNeeds.reduce((sum, value, i) => sum + value * alexKnows[i], 0)
  const lengthA = Math.sqrt(userNeeds.reduce((sum, value) => sum + value * value, 0))
  const lengthB = Math.sqrt(alexKnows.reduce((sum, value) => sum + value * value, 0))
  const cosine = lengthA * lengthB > 0 ? dotProduct / (lengthA * lengthB) : 0

  const top = students[0]

  return (
    <div>
      <PageHeader title="Πώς βγαίνει το ποσοστό;" subtitle="Το σύστημα συστάσεων, πρώτα με απλά λόγια." />

      <div className="space-y-4 p-4">
        <section className="rounded-2xl bg-indigo-50 p-4 text-indigo-950 ring-1 ring-indigo-100">
          <h2 className="font-semibold">Με λίγα λόγια</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-indigo-900">
            <li>Σου προτείνουμε συμφοιτητές που ξέρουν όσα σου λείπουν, όχι όσους ξέρουν τα ίδια με σένα.</li>
            <li>Βαθμολογούμε 4 πράγματα από 0 έως 100%. Το ποσοστό ταιριάσματος είναι ο μέσος όρος τους.</li>
            <li>
              Τα ποσοστά βγαίνουν από το Προφίλ σου. Άλλαξέ το και οι Προτάσεις αλλάζουν αμέσως.
            </li>
          </ul>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <div key={feature.title} className="rounded-xl bg-white p-2.5">
                  <Icon size={16} className="text-indigo-600" />
                  <p className="mt-1 text-xs font-semibold text-gray-900">{feature.title}</p>
                  <p className="text-xs text-gray-500">{feature.text}</p>
                </div>
              )
            })}
          </div>
          <p className="mt-3 text-xs text-indigo-800">
            Δεν χρειάζεται να διαβάσεις τα μαθηματικά για να χρησιμοποιήσεις την εφαρμογή. Σε κάθε πρόταση, το «Γιατί
            αυτή η πρόταση;» δείχνει την ανάλυση για τον συγκεκριμένο φοιτητή.
          </p>
        </section>

        {top && (
          <section className="rounded-2xl bg-white p-4 ring-1 ring-gray-100">
            <h2 className="font-semibold text-gray-900">Οι προτάσεις σου τώρα</h2>
            <p className="mt-1 text-xs text-gray-500">
              Υπολογισμένες από το προφίλ σου: ψάχνεις {user.lookingFor.join(', ') || 'τίποτα ακόμα'}.
            </p>
            <ol className="mt-3 space-y-1">
              {students.map((student, index) => (
                <li key={student.id} className="flex justify-between rounded-lg bg-gray-50 px-3 py-1.5 text-xs">
                  <span>
                    {index + 1}. {student.name}
                  </span>
                  <span className="font-mono font-semibold text-gray-800">{student.matchScore}%</span>
                </li>
              ))}
            </ol>
            <button
              type="button"
              onClick={() => onNavigate('profile')}
              className="mt-2 cursor-pointer text-xs font-semibold text-indigo-600 hover:underline"
            >
              Άλλαξε το προφίλ σου και δες τη σειρά να αλλάζει
            </button>
          </section>
        )}

        <button
          type="button"
          onClick={() => setShowDetails(!showDetails)}
          aria-expanded={showDetails}
          className="flex w-full cursor-pointer items-center justify-between rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-gray-900 ring-1 ring-gray-100 hover:bg-gray-50"
        >
          Λεπτομέρειες: οι τύποι, βήμα βήμα
          <ChevronDown size={18} className={`transition-transform ${showDetails ? 'rotate-180' : ''}`} />
        </button>

        {showDetails && (
          <>
            <Step number={1} title="Δεξιότητες: cosine similarity">
              <p>
                Φτιάχνουμε δύο διανύσματα με μία θέση για κάθε δεξιότητα: <b>A</b> = τι σου λείπει (1 αν το ψάχνεις),{' '}
                <b>B</b> = τι ξέρει ο άλλος (το επίπεδό του από 0 έως 1). Συγκρίνουμε τη «γωνία» τους:
              </p>
              <p className="rounded-xl bg-indigo-50 p-3 text-center font-mono text-base text-indigo-900">
                cos(θ) = (A · B) / (‖A‖ × ‖B‖)
              </p>
              <p>Από 0 έως 1: όσο πιο κοντά στο 1, τόσο περισσότερα από όσα σου λείπουν ξέρει ο άλλος.</p>
            </Step>

            <Step
              number={2}
              title="Δοκίμασέ το: εσύ και ο Αλέξης"
              action={
                isModified && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="flex cursor-pointer items-center gap-1 rounded-lg bg-indigo-50 px-2 py-1 text-xs font-medium text-indigo-600 hover:bg-indigo-100"
                  >
                    <RotateCcw size={12} /> Επαναφορά
                  </button>
                )
              }
            >
              <p className="flex gap-2 rounded-xl bg-amber-50 p-2.5 text-xs text-amber-900">
                <FlaskConical size={15} className="shrink-0" />
                Πείραμα για να καταλάβεις τον τύπο. Τα − / + εδώ δεν αλλάζουν τις Προτάσεις σου· για αυτό άλλαξε το
                Προφίλ.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="text-gray-500">
                      <th className="py-1 font-medium">Δεξιότητα</th>
                      <th className="py-1 text-right font-medium">A: σου λείπει</th>
                      <th className="py-1 text-right font-medium">B: ξέρει ο Αλέξης</th>
                    </tr>
                  </thead>
                  <tbody>
                    {skillNames.map((skill, i) => (
                      <tr key={skill} className="border-t border-gray-100">
                        <td className="py-1.5 font-medium text-gray-800">{skill}</td>
                        <td className="py-1.5 text-right">
                          <ValueStepper
                            value={userNeeds[i]}
                            label={`A για ${skill}`}
                            onChange={(delta) => adjustValue(userNeeds, setUserNeeds, i, delta)}
                          />
                        </td>
                        <td className="py-1.5 text-right">
                          <ValueStepper
                            value={alexKnows[i]}
                            label={`B για ${skill}`}
                            onChange={(delta) => adjustValue(alexKnows, setAlexKnows, i, delta)}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="space-y-1 rounded-xl bg-gray-50 p-3 font-mono text-xs">
                <p>A · B = {dotProduct.toFixed(2)}</p>
                <p>
                  ‖A‖ = {lengthA.toFixed(2)}, ‖B‖ = {lengthB.toFixed(2)}
                </p>
                <p className="font-bold text-indigo-700">
                  cos(θ) = {dotProduct.toFixed(2)} / ({lengthA.toFixed(2)} × {lengthB.toFixed(2)}) = {cosine.toFixed(2)}
                </p>
              </div>
            </Step>

            <Step number={3} title="Μαθήματα, ώρες και στόχος">
              <p>
                <b>Κοινά μαθήματα</b> και <b>ώρες διαβάσματος</b>: πόσα από τα δικά σας είναι κοινά, διά το πλήθος
                εκείνου που έχει λιγότερα. Π.χ. 2 κοινά από 3 = 67%.
              </p>
              <p>
                <b>Στόχος βαθμού</b>: 100% αν είναι ίδιος. Χάνει {Math.round(100 / GOAL_RANGE)}% για κάθε μονάδα
                διαφοράς (π.χ. 8.5 και 9 = 83%).
              </p>
            </Step>

            {top && (
              <Step number={4} title={`Τελικό ποσοστό: ${top.name}`}>
                <div className="space-y-1 rounded-xl bg-gray-50 p-3 text-xs">
                  {[
                    ['Δεξιότητες', top.breakdown.skills],
                    ['Κοινά μαθήματα', top.breakdown.courses],
                    ['Ώρες διαβάσματος', top.breakdown.schedule],
                    ['Στόχος βαθμού', top.breakdown.goal],
                  ].map(([label, value]) => (
                    <p key={label} className="flex justify-between">
                      <span>{label}</span>
                      <span className="font-mono">{value}%</span>
                    </p>
                  ))}
                  <p className="flex justify-between border-t border-gray-200 pt-1 font-bold text-indigo-700">
                    <span>Μέσος όρος</span>
                    <span className="font-mono">{top.matchScore}%</span>
                  </p>
                </div>
                <p>Οι προτάσεις εμφανίζονται από το μεγαλύτερο ποσοστό προς το μικρότερο.</p>
              </Step>
            )}
          </>
        )}

        <p className="flex gap-2 rounded-xl bg-gray-100 p-3 text-xs text-gray-600">
          <Info size={16} className="shrink-0" />
          Mockup: οι φοιτητές είναι φανταστικοί, αλλά τα ποσοστά υπολογίζονται πραγματικά, από τα προφίλ τους και το
          δικό σου. Η αξιολόγηση με αστέρια δεν μπαίνει στο ποσοστό, για να μην αδικούνται οι νέοι χρήστες.
        </p>
      </div>
    </div>
  )
}

export default MLLogic
