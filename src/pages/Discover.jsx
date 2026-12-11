import { useState } from 'react'
import { ArrowUpDown, Bookmark, Lightbulb, Search, X } from 'lucide-react'
import PageHeader from '../components/PageHeader.jsx'
import StudentCard from '../components/StudentCard.jsx'
import ConnectModal from '../components/ConnectModal.jsx'
import { goalOptions } from '../data/mockData.js'

const selectClass =
  'w-full cursor-pointer rounded-xl bg-gray-100 py-1.5 pl-2.5 pr-2 text-xs font-medium text-gray-800 hover:bg-gray-200 focus:outline-none focus:ring-1 focus:ring-indigo-500'

// Tab 1: the recommender system's suggestions.
function Discover({
  currentUser,
  students,
  sentRequestIds,
  partnerIds,
  savedIds,
  showIntro,
  onDismissIntro,
  onToggleSave,
  onSendRequest,
  onCancelRequest,
  onOpenChat,
  onNavigate,
}) {
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [selectedCourse, setSelectedCourse] = useState('all')
  const [selectedGoal, setSelectedGoal] = useState('all')
  const [selectedSkill, setSelectedSkill] = useState('all')
  const [savedOnly, setSavedOnly] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('matchScore')

  // A course or skill removed from the profile cannot stay selected.
  const courseFilter = currentUser.courses.includes(selectedCourse) ? selectedCourse : 'all'
  const skillFilter = currentUser.lookingFor.includes(selectedSkill) ? selectedSkill : 'all'

  const filteredStudents = students
    .filter((student) => {
      if (savedOnly && !savedIds.includes(student.id)) return false
      if (courseFilter !== 'all' && !student.sharedCourses.includes(courseFilter)) return false
      if (selectedGoal !== 'all' && !student.goals.includes(selectedGoal)) return false
      if (skillFilter !== 'all' && !student.skills.some((s) => s.name === skillFilter)) return false
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase()
        const matchesName = student.name.toLowerCase().includes(query)
        const matchesSkill = student.skills.some((skill) => skill.name.toLowerCase().includes(query))
        const matchesCourse = student.courses.some((course) => course.toLowerCase().includes(query))
        return matchesName || matchesSkill || matchesCourse
      }
      return true
    })
    .sort((a, b) => {
      if (sortBy === 'skills') return b.breakdown.skills - a.breakdown.skills
      if (sortBy === 'schedule') return b.breakdown.schedule - a.breakdown.schedule
      return b.matchScore - a.matchScore
    })

  const hasFilters =
    savedOnly || courseFilter !== 'all' || selectedGoal !== 'all' || skillFilter !== 'all' || searchQuery !== ''

  function resetFilters() {
    setSelectedCourse('all')
    setSelectedGoal('all')
    setSelectedSkill('all')
    setSavedOnly(false)
    setSearchQuery('')
  }

  function handleSend(studentId, customMessage, course) {
    onSendRequest(studentId, customMessage, course)
    setSelectedStudent(null)
  }

  return (
    <div>
      <PageHeader
        title={`Γεια σου, ${currentUser.firstName}`}
        subtitle="Βρες συνεργάτη για εργασίες και διάβασμα, με δεξιότητες που σου λείπουν."
      />

      {showIntro && (
        <div className="mx-4 mb-1 rounded-2xl bg-indigo-50 p-3.5 text-indigo-950 ring-1 ring-indigo-100">
          <p className="flex items-center gap-1.5 text-sm font-semibold">
            <Lightbulb size={16} className="text-indigo-600" /> Πώς δουλεύει
          </p>
          <ol className="mt-1.5 list-decimal space-y-0.5 pl-5 text-xs text-indigo-900">
            <li>Στο Προφίλ γράφεις τι ξέρεις, τι σου λείπει και τα μαθήματά σου.</li>
            <li>Εδώ βλέπεις συμφοιτητές που ξέρουν όσα σου λείπουν, με ποσοστό ταιριάσματος.</li>
            <li>Στέλνεις αίτημα και, αν δεχτούν, συνεργάζεστε μέσα από τη Συνομιλία.</li>
          </ol>
          <div className="mt-2 flex items-center justify-between gap-2">
            <p className="text-[11px] text-indigo-800/80">Mockup: οι φοιτητές είναι φανταστικοί.</p>
            <button
              type="button"
              onClick={onDismissIntro}
              className="shrink-0 cursor-pointer rounded-lg bg-indigo-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-indigo-700"
            >
              Το κατάλαβα
            </button>
          </div>
        </div>
      )}

      <div className="space-y-2.5 bg-white px-5 pb-3 pt-2">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Όνομα ή δεξιότητα..."
              className="w-full rounded-xl bg-gray-100 py-1.5 pl-8 pr-7 text-xs text-gray-800 placeholder:text-gray-400 focus:bg-white focus:ring-1 focus:ring-indigo-500 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Καθαρισμός αναζήτησης"
                className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 hover:text-gray-600"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <div className="relative flex items-center">
            <ArrowUpDown size={13} className="pointer-events-none absolute left-2.5 text-gray-500" />
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
              aria-label="Ταξινόμηση προτάσεων"
              className="cursor-pointer rounded-xl bg-gray-100 py-1.5 pl-7 pr-2.5 text-xs font-medium text-gray-700 hover:bg-gray-200 focus:outline-none"
            >
              <option value="matchScore">Ταίριασμα %</option>
              <option value="skills">Δεξιότητες</option>
              <option value="schedule">Κοινές ώρες</option>
            </select>
          </div>
        </div>

        <div role="group" aria-label="Ψάχνω συνεργάτη για" className="grid grid-cols-3 gap-1 rounded-xl bg-gray-100 p-1">
          {goalOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setSelectedGoal(option.id)}
              aria-pressed={selectedGoal === option.id}
              className={`cursor-pointer rounded-lg py-1.5 text-xs font-semibold ${
                selectedGoal === option.id ? 'bg-white text-indigo-700 shadow-sm' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-2">
          <span className="w-12 shrink-0 text-[11px] font-medium text-gray-500">Μάθημα</span>
          <select value={courseFilter} onChange={(event) => setSelectedCourse(event.target.value)} className={selectClass}>
            <option value="all">Όλα τα μαθήματα</option>
            {currentUser.courses.map((course) => (
              <option key={course} value={course}>
                {course}
              </option>
            ))}
          </select>
        </label>
        <div className="flex items-center gap-2">
          <label className="flex flex-1 items-center gap-2">
            <span className="w-12 shrink-0 text-[11px] font-medium text-gray-500">Ξέρει</span>
            <select value={skillFilter} onChange={(event) => setSelectedSkill(event.target.value)} className={selectClass}>
              <option value="all">Όλες οι δεξιότητες</option>
              {currentUser.lookingFor.map((skill) => (
                <option key={skill} value={skill}>
                  {skill}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={() => setSavedOnly(!savedOnly)}
            aria-pressed={savedOnly}
            title="Μόνο τα αποθηκευμένα"
            className={`flex shrink-0 cursor-pointer items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold ${
              savedOnly ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Bookmark size={13} fill={savedOnly ? 'currentColor' : 'none'} /> Αποθηκευμένα ({savedIds.length})
          </button>
        </div>
        <p className="text-[11px] text-gray-500">
          Τα μαθήματα και οι δεξιότητες των φίλτρων έρχονται από το{' '}
          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className="cursor-pointer font-semibold text-indigo-600 hover:underline"
          >
            Προφίλ σου
          </button>
          .
        </p>
      </div>

      <div className="space-y-3 p-4">
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span>
            {filteredStudents.length} {filteredStudents.length === 1 ? 'πρόταση' : 'προτάσεις'} · με πράσινο ό,τι ψάχνεις
          </span>
          {hasFilters && (
            <button type="button" onClick={resetFilters} className="cursor-pointer font-semibold text-indigo-600 hover:underline">
              Καθαρισμός φίλτρων
            </button>
          )}
        </div>
        {filteredStudents.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
            currentUser={currentUser}
            isSent={sentRequestIds.includes(student.id)}
            isPartner={partnerIds.includes(student.id)}
            isSaved={savedIds.includes(student.id)}
            onToggleSave={onToggleSave}
            onConnect={setSelectedStudent}
            onCancelRequest={onCancelRequest}
            onOpenChat={onOpenChat}
            onShowAlgorithm={() => onNavigate('ml')}
          />
        ))}
        {filteredStudents.length === 0 && (
          <div className="rounded-2xl bg-white py-10 text-center ring-1 ring-gray-100">
            <p className="text-sm text-gray-500">Δεν βρέθηκαν προτάσεις με αυτά τα φίλτρα.</p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-2 cursor-pointer text-xs font-semibold text-indigo-600 hover:underline"
            >
              Καθαρισμός φίλτρων
            </button>
          </div>
        )}
      </div>

      {selectedStudent && (
        <ConnectModal student={selectedStudent} onClose={() => setSelectedStudent(null)} onSend={handleSend} />
      )}
    </div>
  )
}

export default Discover
