import { Star } from 'lucide-react'

// How past partners rated this student. New users have no rating yet.
function Rating({ rating }) {
  if (!rating) {
    return (
      <span className="text-xs text-gray-500" title="Δεν έχει αξιολογήσεις ακόμα">
        Νέος χρήστης
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1 text-xs text-gray-600" title="Μέση αξιολόγηση από προηγούμενους συνεργάτες">
      <Star size={12} className="fill-amber-400 text-amber-400" />
      <span className="font-semibold text-gray-800">{rating.score.toFixed(1).replace('.', ',')}</span>
      <span>
        · {rating.count} {rating.count === 1 ? 'συνεργασία' : 'συνεργασίες'}
      </span>
    </span>
  )
}

export default Rating
