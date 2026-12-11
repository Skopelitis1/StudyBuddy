import { useEffect, useRef, useState } from 'react'
import {
  BookOpen,
  Bookmark,
  Check,
  ChevronDown,
  ChevronUp,
  Clock,
  MessageCircle,
  Sparkles,
  Target,
  UserPlus,
} from 'lucide-react'
import Avatar from './Avatar.jsx'
import MatchScore from './MatchScore.jsx'
import Rating from './Rating.jsx'
import SkillList from './SkillList.jsx'

const breakdownLabels = {
  skills: 'Δεξιότητες',
  courses: 'Κοινά μαθήματα',
  schedule: 'Ώρες διαβάσματος',
  goal: 'Στόχος βαθμού',
}

const goalLabels = { project: 'Project', study: 'Διάβασμα' }

// One recommended student on the Suggestions tab.
// V2: shorter card, rating, and the "why" panel opens below the buttons
// and scrolls into view, so it is always seen (also inside the phone frame).
function StudentCard({
  student,
  currentUser,
  isSent,
  isPartner,
  isSaved,
  onToggleSave,
  onConnect,
  onCancelRequest,
  onOpenChat,
  onShowAlgorithm,
}) {
  const [showDetails, setShowDetails] = useState(false)
  const detailsRef = useRef(null)
  const userSkillNames = currentUser.skills.map((skill) => skill.name)

  useEffect(() => {
    if (showDetails && detailsRef.current) {
      detailsRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }, [showDetails])

  const coursesText =
    student.sharedCourses.length === 0
      ? 'Κανένα κοινό μάθημα'
      : student.sharedCourses.length === 1
        ? '1 κοινό μάθημα'
        : `${student.sharedCourses.length} κοινά μαθήματα`

  return (
    <article className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-gray-100">
      <div className="flex items-start gap-3">
        <Avatar initials={student.initials} color={student.avatarColor} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1">
            <h2 className="truncate font-semibold text-gray-900">{student.name}</h2>
            <button
              type="button"
              onClick={() => onToggleSave(student.id)}
              aria-label={isSaved ? 'Αφαίρεση από τα αποθηκευμένα' : 'Αποθήκευση προφίλ'}
              title={isSaved ? 'Αφαίρεση από τα αποθηκευμένα' : 'Αποθήκευση προφίλ'}
              className={`shrink-0 cursor-pointer rounded-lg p-1 ${
                isSaved ? 'text-indigo-600' : 'text-gray-400 hover:bg-gray-100 hover:text-gray-600'
              }`}
            >
              <Bookmark size={16} fill={isSaved ? 'currentColor' : 'none'} />
            </button>
          </div>
          <p className="truncate text-xs text-gray-500">
            {student.department} · {student.year}
          </p>
          <Rating rating={student.rating} />
        </div>
        <MatchScore score={student.matchScore} />
      </div>

      <p className="mt-3 flex gap-2 rounded-xl bg-indigo-50 px-3 py-2 text-[13px] leading-snug text-indigo-900">
        <Sparkles size={15} className="mt-0.5 shrink-0 text-indigo-500" />
        {student.summary}
      </p>

      <div className="mt-2.5 space-y-1.5">
        <SkillList label="Ξέρει" skills={student.skills.map((s) => s.name)} highlight={currentUser.lookingFor} />
        <p className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-600">
          <span className="flex items-center gap-1">
            <BookOpen size={13} /> {coursesText}
          </span>
          <span className="flex items-center gap-1">
            <Clock size={13} /> {student.studyTimes.join(', ')}
          </span>
          <span className="flex items-center gap-1">
            <Target size={13} /> {student.gradeGoal}
          </span>
          <span className="text-gray-500">Για: {student.goals.map((g) => goalLabels[g]).join(' & ')}</span>
        </p>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setShowDetails(!showDetails)}
          aria-expanded={showDetails}
          className="-ml-2 flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-xl px-2 py-2 text-[13px] font-medium text-indigo-600 hover:bg-indigo-50"
        >
          Γιατί αυτή η πρόταση;
          {showDetails ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
        </button>
        {isPartner ? (
          <button
            type="button"
            onClick={() => onOpenChat(student)}
            className="ml-auto flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl bg-emerald-600 px-3 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            <MessageCircle size={16} /> Συνομιλία
          </button>
        ) : isSent ? (
          <button
            type="button"
            onClick={() => onCancelRequest(student.id)}
            title="Πάτα για ακύρωση αιτήματος"
            className="ml-auto flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl bg-gray-100 px-3 py-2 text-sm font-semibold text-gray-600 hover:bg-rose-50 hover:text-rose-600"
          >
            <Check size={16} /> Στάλθηκε (Ακύρωση)
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onConnect(student)}
            className="ml-auto flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
          >
            <UserPlus size={16} /> Στείλε αίτημα
          </button>
        )}
      </div>

      {showDetails && (
        <div ref={detailsRef} className="mt-2 scroll-mb-4 space-y-3 rounded-xl bg-gray-50 p-3">
          <p className="text-xs font-semibold text-gray-800">
            {student.matchScore}% ταίριασμα: ο μέσος όρος αυτών των τεσσάρων
          </p>
          {Object.keys(breakdownLabels).map((key) => (
            <div key={key}>
              <div className="flex justify-between text-xs text-gray-700">
                <span className="font-medium">{breakdownLabels[key]}</span>
                <span className="font-semibold">{student.breakdown[key]}%</span>
              </div>
              <div className="mt-1 h-1.5 rounded-full bg-gray-200">
                <div className="h-1.5 rounded-full bg-indigo-500" style={{ width: `${student.breakdown[key]}%` }} />
              </div>
              <p className="mt-1 text-xs text-gray-500">{student.reasons[key]}</p>
            </div>
          ))}
          <SkillList
            label={`${student.name.split(' ')[0]} ψάχνει`}
            skills={student.lookingFor}
            highlight={userSkillNames}
          />
          <p className="border-t border-gray-200 pt-2 text-xs text-gray-500">
            Τα ποσοστά αλλάζουν μόλις αλλάξεις το Προφίλ σου.{' '}
            <button
              type="button"
              onClick={onShowAlgorithm}
              className="cursor-pointer font-semibold text-indigo-600 hover:underline"
            >
              Πώς υπολογίζονται;
            </button>
          </p>
        </div>
      )}
    </article>
  )
}

export default StudentCard
