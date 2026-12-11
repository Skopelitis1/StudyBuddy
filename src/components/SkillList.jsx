import { Check } from 'lucide-react'

// A plain list of skills, written as text. Since V2 the skills are no longer
// pills, because reviewers tried to tap them as if they were buttons.
// Skills in "highlight" are written in green with a tick.
function SkillList({ label, skills, highlight = [] }) {
  return (
    <p className="text-xs leading-relaxed text-gray-600">
      {label && <span className="font-medium text-gray-500">{label}: </span>}
      {skills.map((name, index) => {
        const isMatch = highlight.includes(name)
        return (
          <span key={name}>
            {index > 0 && <span className="text-gray-300"> · </span>}
            <span className={isMatch ? 'font-semibold text-emerald-700' : 'text-gray-700'}>
              {isMatch && <Check size={11} strokeWidth={3} className="mr-0.5 inline -translate-y-px" />}
              {name}
            </span>
          </span>
        )
      })}
    </p>
  )
}

export default SkillList
