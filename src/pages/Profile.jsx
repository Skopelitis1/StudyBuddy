import { useState } from 'react'
import { Building2, Clock, Library, Minus, Plus, Sparkles, Target, Video, X } from 'lucide-react'
import Avatar from '../components/Avatar.jsx'
import ThemeToggle from '../components/ThemeToggle.jsx'
import { extraCoursesPool, extraSkillsPool, gradeGoalOptions, studyTimeOptions } from '../data/mockData.js'

const preferenceIcons = {
  online: Video,
  library: Library,
  campus: Building2,
}

function levelLabel(level) {
  if (level >= 80) return 'Προχωρημένο'
  if (level >= 60) return 'Μέτριο'
  return 'Βασικό'
}

// A chip that is clearly a choice: a tick when selected, a plus when not.
function ChoiceChip({ selected, onClick, children, single = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium ${
        selected
          ? 'bg-indigo-600 text-white'
          : 'bg-gray-100 text-gray-600 ring-1 ring-gray-200 hover:bg-gray-200'
      }`}
    >
      {selected ? '✓ ' : single ? '' : '+ '}
      {children}
    </button>
  )
}

function Section({ title, hint, children, action }) {
  return (
    <section className="rounded-2xl bg-white p-4 ring-1 ring-gray-100">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-semibold text-gray-900">{title}</h2>
        {action}
      </div>
      {hint && <p className="mt-1 text-xs text-gray-500">{hint}</p>}
      <div className="mt-3">{children}</div>
    </section>
  )
}

// Tab 3: the user's own profile. V2: every change here updates the match
// scores on the Suggestions tab straight away.
function Profile({
  user,
  meetingPreferences,
  activeMeetingPreferences,
  onToggleMeetingPreference,
  onUpdateSkillLevel,
  onAddSkill,
  onRemoveSkill,
  onToggleLookingFor,
  onToggleCourse,
  onToggleStudyTime,
  onSetGradeGoal,
  topMatch,
  suggestionCount,
  sentCount,
  partnerCount,
}) {
  const [showAddSkill, setShowAddSkill] = useState(false)

  const stats = [
    { label: 'Προτάσεις', value: suggestionCount },
    { label: 'Αιτήματα που έστειλες', value: sentCount },
    { label: 'Συνεργάτες', value: partnerCount },
  ]

  const currentSkillNames = user.skills.map((s) => s.name)
  const addableSkills = extraSkillsPool.filter((skill) => !currentSkillNames.includes(skill))
  const lookingForChoices = extraSkillsPool.filter((skill) => !currentSkillNames.includes(skill))

  return (
    <div>
      <div className="relative flex flex-col items-center bg-white px-5 pb-5 pt-6 text-center">
        <div className="absolute right-4 top-4">
          <ThemeToggle />
        </div>
        <Avatar initials={user.initials} color={user.avatarColor} size="lg" />
        <h1 className="mt-3 text-xl font-bold text-gray-900">{user.name}</h1>
        <p className="text-sm text-gray-500">
          {user.department} · {user.year}
        </p>
        <div className="mt-4 grid w-full grid-cols-3 gap-2">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-xl bg-gray-50 p-2">
              <p className="text-lg font-bold text-indigo-600">{stat.value}</p>
              <p className="text-[11px] leading-tight text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4 p-4">
        {topMatch && (
          <p className="flex gap-2 rounded-xl bg-indigo-50 p-3 text-xs text-indigo-900" aria-live="polite">
            <Sparkles size={15} className="shrink-0 text-indigo-500" />
            <span>
              Κάθε αλλαγή εδώ ενημερώνει αμέσως τις Προτάσεις. Τώρα πρώτη πρόταση:{' '}
              <b>
                {topMatch.name} ({topMatch.matchScore}%)
              </b>
              .
            </span>
          </p>
        )}

        <Section
          title="Οι δεξιότητές μου"
          hint="Ρύθμισε το επίπεδό σου με τα κουμπιά − / +."
          action={
            <button
              type="button"
              onClick={() => setShowAddSkill(!showAddSkill)}
              aria-expanded={showAddSkill}
              className="flex cursor-pointer items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-600 hover:bg-indigo-100"
            >
              <Plus size={14} /> Προσθήκη
            </button>
          }
        >
          {showAddSkill && addableSkills.length > 0 && (
            <div className="mb-3 rounded-xl bg-gray-50 p-2.5">
              <p className="mb-1.5 text-xs font-medium text-gray-600">Επίλεξε δεξιότητα για προσθήκη:</p>
              <div className="flex flex-wrap gap-1.5">
                {addableSkills.map((skillName) => (
                  <button
                    key={skillName}
                    type="button"
                    onClick={() => {
                      onAddSkill(skillName)
                      setShowAddSkill(false)
                    }}
                    className="cursor-pointer rounded-full bg-white px-2.5 py-1 text-xs font-medium text-gray-700 ring-1 ring-gray-200 hover:bg-indigo-50 hover:text-indigo-700"
                  >
                    + {skillName}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-3">
            {user.skills.map((skill) => (
              <div key={skill.name}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-gray-800">{skill.name}</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-gray-500">
                      {levelLabel(skill.level)} ({skill.level}%)
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateSkillLevel(skill.name, -10)}
                      aria-label={`Μείωση ${skill.name}`}
                      className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-md bg-gray-100 text-gray-600 hover:bg-gray-200"
                    >
                      <Minus size={12} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onUpdateSkillLevel(skill.name, 10)}
                      aria-label={`Αύξηση ${skill.name}`}
                      className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-md bg-gray-100 text-gray-600 hover:bg-gray-200"
                    >
                      <Plus size={12} />
                    </button>
                    {user.skills.length > 1 && (
                      <button
                        type="button"
                        onClick={() => onRemoveSkill(skill.name)}
                        aria-label={`Αφαίρεση ${skill.name}`}
                        className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-md text-gray-400 hover:bg-rose-50 hover:text-rose-600"
                      >
                        <X size={12} />
                      </button>
                    )}
                  </div>
                </div>
                <div className="mt-1.5 h-2 rounded-full bg-gray-100">
                  <div className="h-2 rounded-full bg-indigo-500 transition-all" style={{ width: `${skill.level}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section
          title="Ψάχνω κάποιον που ξέρει"
          hint="Αυτό μετράει περισσότερο στο ταίριασμα. Εμφανίζεται και ως φίλτρο «Ξέρει» στις Προτάσεις."
        >
          <div className="flex flex-wrap gap-1.5">
            {lookingForChoices.map((skill) => (
              <ChoiceChip key={skill} selected={user.lookingFor.includes(skill)} onClick={() => onToggleLookingFor(skill)}>
                {skill}
              </ChoiceChip>
            ))}
          </div>
        </Section>

        <Section title="Μαθήματα εξαμήνου" hint="Τα μαθήματα που παρακολουθείς. Εμφανίζονται και ως φίλτρο «Μάθημα».">
          <div className="flex flex-wrap gap-1.5">
            {extraCoursesPool.map((course) => (
              <ChoiceChip key={course} selected={user.courses.includes(course)} onClick={() => onToggleCourse(course)}>
                {course}
              </ChoiceChip>
            ))}
          </div>
        </Section>

        <Section title="Πότε διαβάζεις" hint="Διάλεξε όσες ισχύουν.">
          <div className="flex flex-wrap gap-1.5">
            {studyTimeOptions.map((time) => (
              <ChoiceChip key={time} selected={user.studyTimes.includes(time)} onClick={() => onToggleStudyTime(time)}>
                <Clock size={12} className="mr-1 inline -translate-y-px" />
                {time}
              </ChoiceChip>
            ))}
          </div>
        </Section>

        <Section title="Στόχος βαθμού" hint="Διάλεξε έναν.">
          <div role="radiogroup" aria-label="Στόχος βαθμού" className="flex flex-wrap gap-1.5">
            {gradeGoalOptions.map((goal) => (
              <ChoiceChip key={goal} single selected={user.gradeGoal === goal} onClick={() => onSetGradeGoal(goal)}>
                <Target size={12} className="mr-1 inline -translate-y-px" />
                {goal}
              </ChoiceChip>
            ))}
          </div>
        </Section>

        <Section title="Πού προτιμάς να συναντιέστε" hint="Το βλέπουν οι συνεργάτες σου. Δεν αλλάζει το ποσοστό.">
          <div className="flex flex-wrap gap-2">
            {meetingPreferences.map((preference) => {
              const Icon = preferenceIcons[preference.id]
              const isActive = activeMeetingPreferences.includes(preference.id)
              return (
                <button
                  key={preference.id}
                  type="button"
                  onClick={() => onToggleMeetingPreference(preference.id)}
                  aria-pressed={isActive}
                  className={`flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium ${
                    isActive ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <Icon size={16} /> {preference.label}
                </button>
              )
            })}
          </div>
        </Section>
      </div>
    </div>
  )
}

export default Profile
