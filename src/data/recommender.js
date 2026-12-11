// The recommender system. Since V2 the match scores are calculated here,
// live, from the user's profile, instead of being written by hand.
//
// Four scores from 0 to 1, and the match is their average:
// - skills:   cosine similarity between what the user is LOOKING FOR
//             and what the other student KNOWS (complementary skills)
// - courses:  share of common courses (common / courses of the one with fewer)
// - schedule: share of common study times (same formula)
// - goal:     how close the two grade goals are

export const GOAL_RANGE = 3 // goals differ by at most 7+ vs 10, so 3 points

function cosineSimilarity(a, b) {
  const dot = a.reduce((sum, value, i) => sum + value * b[i], 0)
  const lengthA = Math.sqrt(a.reduce((sum, value) => sum + value * value, 0))
  const lengthB = Math.sqrt(b.reduce((sum, value) => sum + value * value, 0))
  if (lengthA === 0 || lengthB === 0) return 0
  return dot / (lengthA * lengthB)
}

function overlap(listA, listB) {
  const common = listA.filter((item) => listB.includes(item))
  const smaller = Math.min(listA.length, listB.length)
  return { common, score: smaller === 0 ? 0 : common.length / smaller }
}

export function parseGoal(goal) {
  return Number.parseFloat(goal)
}

export function scoreStudent(user, student) {
  // Skills: one position per skill that appears in either list.
  const vocabulary = [...new Set([...user.lookingFor, ...student.skills.map((s) => s.name)])]
  const needs = vocabulary.map((name) => (user.lookingFor.includes(name) ? 1 : 0))
  const knows = vocabulary.map((name) => {
    const skill = student.skills.find((s) => s.name === name)
    return skill ? skill.level / 100 : 0
  })
  const skills = cosineSimilarity(needs, knows)
  const coveredSkills = student.skills.filter((s) => user.lookingFor.includes(s.name)).map((s) => s.name)

  const courses = overlap(user.courses, student.courses)
  const schedule = overlap(user.studyTimes, student.studyTimes)

  const goalGap = Math.abs(parseGoal(user.gradeGoal) - parseGoal(student.gradeGoal))
  const goal = Math.max(0, 1 - goalGap / GOAL_RANGE)

  const breakdown = {
    skills: Math.round(skills * 100),
    courses: Math.round(courses.score * 100),
    schedule: Math.round(schedule.score * 100),
    goal: Math.round(goal * 100),
  }
  const matchScore = Math.round((breakdown.skills + breakdown.courses + breakdown.schedule + breakdown.goal) / 4)

  // Plain-language reasons, one per category, for "Γιατί αυτή η πρόταση;".
  const firstName = student.name.split(' ')[0]
  const reasons = {
    skills:
      coveredSkills.length > 0
        ? `Ξέρει ${coveredSkills.join(', ')}: ${coveredSkills.length} από τα ${user.lookingFor.length} που ψάχνεις.`
        : user.lookingFor.length === 0
          ? 'Δεν έχεις δηλώσει στο Προφίλ τι ψάχνεις.'
          : 'Δεν ξέρει κάτι από όσα ψάχνεις.',
    courses:
      courses.common.length > 0
        ? `Κοινά μαθήματα: ${courses.common.join(', ')}.`
        : 'Δεν έχετε κοινό μάθημα αυτό το εξάμηνο.',
    schedule:
      schedule.common.length > 0
        ? `Διαβάζετε και οι δύο: ${schedule.common.join(', ')}.`
        : `Διαφορετικές ώρες: εσύ ${user.studyTimes.join(', ') || '–'}, ${firstName} ${student.studyTimes.join(', ')}.`,
    goal:
      goalGap === 0
        ? `Ίδιος στόχος βαθμού (${student.gradeGoal}).`
        : `Στόχος: εσύ ${user.gradeGoal}, ${firstName} ${student.gradeGoal}.`,
  }

  // One-line summary shown on the card.
  const parts = []
  if (coveredSkills.length > 0) parts.push(`Ξέρει ${coveredSkills.slice(0, 2).join(' και ')} που ψάχνεις`)
  if (courses.common.length > 0)
    parts.push(courses.common.length === 1 ? `κοινό μάθημα ${courses.common[0]}` : `${courses.common.length} κοινά μαθήματα`)
  if (schedule.common.length > 0) parts.push(`διαβάζετε ${schedule.common[0]}`)
  const summary = parts.length > 0 ? `${parts.join(', ')}.` : 'Λίγα κοινά με το προφίλ σου.'

  return {
    ...student,
    matchScore,
    breakdown,
    reasons,
    summary: summary.charAt(0).toUpperCase() + summary.slice(1),
    sharedCourses: courses.common,
    coveredSkills,
  }
}

// All students, best match first.
export function rankStudents(user, students) {
  return students.map((student) => scoreStudent(user, student)).sort((a, b) => b.matchScore - a.matchScore)
}
