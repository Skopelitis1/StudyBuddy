// All the sample data of the mockup lives here. Every person is invented.
// Since V2 the match scores are NOT written here: src/data/recommender.js
// calculates them live from the user's profile.

// The student who is using the app.
export const currentUser = {
  name: 'Δημήτρης Αντωνίου',
  firstName: 'Δημήτρη', // vocative, used in "Γεια σου, Δημήτρη"
  initials: 'ΔΑ',
  avatarColor: 'bg-indigo-500',
  department: 'Πληροφορική',
  year: '3ο έτος',
  studyTimes: ['Βράδια'],
  gradeGoal: '8.5+',
  // level is a percentage from 0 to 100
  skills: [
    { name: 'Python', level: 90 },
    { name: 'Machine Learning', level: 75 },
    { name: 'SQL', level: 60 },
    { name: 'Git', level: 50 },
  ],
  // Skills the user does NOT have and wants a partner for.
  lookingFor: ['UI Design', 'React', 'Στατιστική', 'Java'],
  courses: [
    'Τεχνολογία Λογισμικού',
    'Μηχανική Μάθηση',
    'Βάσεις Δεδομένων',
    'Αλληλεπίδραση Ανθρώπου-Υπολογιστή',
  ],
}

// goals: what the student wants a partner for ('project', 'study' or both).
// rating: average rating from past partners (1 to 5) and how many rated. null = new user.
export const recommendedStudents = [
  {
    id: 1,
    name: 'Αλέξης Παπαδόπουλος',
    vocative: 'Αλέξη',
    initials: 'ΑΠ',
    avatarColor: 'bg-rose-500',
    department: 'Διοικητική Επιστήμη & Τεχνολογία',
    year: '3ο έτος',
    skills: [
      { name: 'UI Design', level: 90 },
      { name: 'React', level: 85 },
      { name: 'Figma', level: 80 },
      { name: 'HTML/CSS', level: 75 },
    ],
    lookingFor: ['Python'],
    courses: ['Τεχνολογία Λογισμικού', 'Αλληλεπίδραση Ανθρώπου-Υπολογιστή', 'Αναλυτική Διαδικτύου'],
    studyTimes: ['Βράδια'],
    gradeGoal: '8.5+',
    goals: ['project'],
    rating: { score: 4.8, count: 12 },
    suggestedCourse: 'Τεχνολογία Λογισμικού',
    suggestedMessage:
      'Γεια σου Αλέξη! Είδα ότι ξέρεις UI Design και React. Ψάχνω συνεργάτη για το project της Τεχνολογίας Λογισμικού. Εγώ μπορώ να αναλάβω το backend σε Python. Κάνουμε ομάδα;',
    autoReply:
      'Γεια σου Δημήτρη! Πολύ ωραία, έψαχνα κάποιον για το backend σε Python. Πότε σε βολεύει να μιλήσουμε στο Discord για να χωρίσουμε τα κομμάτια;',
  },
  {
    id: 2,
    name: 'Μαρία Κωνσταντίνου',
    vocative: 'Μαρία',
    initials: 'ΜΚ',
    avatarColor: 'bg-emerald-500',
    department: 'Στατιστική',
    year: '4ο έτος',
    skills: [
      { name: 'Στατιστική', level: 90 },
      { name: 'R', level: 85 },
      { name: 'Data Visualization', level: 70 },
      { name: 'Excel', level: 60 },
    ],
    lookingFor: ['Machine Learning'],
    courses: ['Μηχανική Μάθηση', 'Βάσεις Δεδομένων', 'Αναλυτική Διαδικτύου'],
    studyTimes: ['Απογεύματα', 'Σαββατοκύριακα'],
    gradeGoal: '9+',
    goals: ['project', 'study'],
    rating: { score: 4.9, count: 8 },
    suggestedCourse: 'Μηχανική Μάθηση',
    suggestedMessage:
      'Γεια σου Μαρία! Ψάχνω συνεργάτη για το project της Μηχανικής Μάθησης. Εγώ ξέρω Python και Machine Learning, εσύ Στατιστική και R. Θα ήθελες να το κάνουμε μαζί;',
    autoReply:
      'Καλησπέρα Δημήτρη! Φυσικά, τέλειος συνδυασμός. Έχω ήδη κατεβάσει το dataset του μαθήματος, σου το στέλνω να το δούμε!',
  },
  {
    id: 3,
    name: 'Νίκος Γεωργίου',
    vocative: 'Νίκο',
    initials: 'ΝΓ',
    avatarColor: 'bg-amber-500',
    department: 'Πληροφορική',
    year: '2ο έτος',
    skills: [
      { name: 'Java', level: 85 },
      { name: 'Spring Boot', level: 70 },
      { name: 'Docker', level: 60 },
      { name: 'Git', level: 70 },
    ],
    lookingFor: ['Python', 'SQL'],
    courses: ['Τεχνολογία Λογισμικού', 'Βάσεις Δεδομένων'],
    studyTimes: ['Πρωινά'],
    gradeGoal: '8+',
    goals: ['project'],
    rating: { score: 4.5, count: 5 },
    suggestedCourse: 'Τεχνολογία Λογισμικού',
    suggestedMessage:
      'Γεια σου Νίκο! Ψάχνω κάποιον με Java για το project της Τεχνολογίας Λογισμικού. Εγώ ξέρω Python και SQL. Μπορούμε να βρούμε κοινές ώρες για να δουλέψουμε;',
    autoReply:
      'Γεια σου Δημήτρη! Ναι, μπορούμε να δουλεύουμε ασύγχρονα στο GitHub και να βρισκόμαστε απογεύματα. Μέσα!',
  },
  {
    id: 4,
    name: 'Σοφία Αλεξίου',
    vocative: 'Σοφία',
    initials: 'ΣΑ',
    avatarColor: 'bg-fuchsia-500',
    department: 'Διοικητική Επιστήμη & Τεχνολογία',
    year: '3ο έτος',
    skills: [
      { name: 'React', level: 90 },
      { name: 'TypeScript', level: 80 },
      { name: 'Node.js', level: 70 },
      { name: 'UI Design', level: 60 },
    ],
    lookingFor: ['Machine Learning', 'Python'],
    courses: ['Τεχνολογία Λογισμικού', 'Αλληλεπίδραση Ανθρώπου-Υπολογιστή', 'Τεχνητή Νοημοσύνη'],
    studyTimes: ['Βράδια', 'Σαββατοκύριακα'],
    gradeGoal: '9+',
    goals: ['project'],
    rating: { score: 4.7, count: 9 },
    suggestedCourse: 'Τεχνολογία Λογισμικού',
    suggestedMessage:
      'Γεια σου Σοφία! Είδα ότι ξέρεις React και TypeScript. Ψάχνω κάποιον για το frontend στο project της Τεχνολογίας Λογισμικού, εγώ κάνω το backend σε Python. Σε ενδιαφέρει;',
    autoReply:
      'Γεια σου Δημήτρη! Ναι, ακούγεται τέλειο. Έχω ήδη στήσει ένα React template, να σου στείλω το repo;',
  },
  {
    id: 5,
    name: 'Πέτρος Νικολάου',
    vocative: 'Πέτρο',
    initials: 'ΠΝ',
    avatarColor: 'bg-sky-600',
    department: 'Πληροφορική',
    year: '4ο έτος',
    skills: [
      { name: 'C++', level: 85 },
      { name: 'Java', level: 75 },
      { name: 'Git', level: 80 },
    ],
    lookingFor: ['UI Design'],
    courses: ['Μηχανική Μάθηση', 'Τεχνητή Νοημοσύνη', 'Βάσεις Δεδομένων'],
    studyTimes: ['Βράδια'],
    gradeGoal: '8.5+',
    goals: ['study'],
    rating: { score: 4.6, count: 14 },
    suggestedCourse: 'Μηχανική Μάθηση',
    suggestedMessage:
      'Γεια σου Πέτρο! Διαβάζουμε και οι δύο βράδια για τη Μηχανική Μάθηση. Θέλεις να κάνουμε μαζί επανάληψη πριν την εξεταστική;',
    autoReply:
      'Γεια σου Δημήτρη! Ναι, καλή ιδέα. Πάμε Τρίτη βράδυ online; Έχω ήδη λύσει τα θέματα της περσινής χρονιάς.',
  },
  {
    id: 6,
    name: 'Ελπίδα Μαυρίδη',
    vocative: 'Ελπίδα',
    initials: 'ΕΜ',
    avatarColor: 'bg-teal-500',
    department: 'Στατιστική',
    year: '3ο έτος',
    skills: [
      { name: 'Στατιστική', level: 80 },
      { name: 'Excel', level: 75 },
      { name: 'R', level: 70 },
      { name: 'Python', level: 60 },
    ],
    lookingFor: ['SQL', 'Machine Learning'],
    courses: ['Μηχανική Μάθηση', 'Αναλυτική Διαδικτύου'],
    studyTimes: ['Πρωινά', 'Απογεύματα'],
    gradeGoal: '8+',
    goals: ['study'],
    rating: { score: 4.4, count: 4 },
    suggestedCourse: 'Μηχανική Μάθηση',
    suggestedMessage:
      'Γεια σου Ελπίδα! Εγώ ξέρω Machine Learning και εσύ Στατιστική. Θέλεις να διαβάσουμε μαζί για τη Μηχανική Μάθηση;',
    autoReply:
      'Γεια σου Δημήτρη! Ευχαρίστως. Μπορώ να σου εξηγήσω τα στατιστικά κομμάτια κι εσύ τα μοντέλα.',
  },
  {
    id: 7,
    name: 'Ιωάννα Δημητρίου',
    vocative: 'Ιωάννα',
    initials: 'ΙΔ',
    avatarColor: 'bg-orange-500',
    department: 'Διοικητική Επιστήμη & Τεχνολογία',
    year: '2ο έτος',
    skills: [
      { name: 'Figma', level: 90 },
      { name: 'UI Design', level: 85 },
      { name: 'HTML/CSS', level: 70 },
    ],
    lookingFor: ['React', 'Python'],
    courses: ['Αλληλεπίδραση Ανθρώπου-Υπολογιστή', 'Αναλυτική Διαδικτύου'],
    studyTimes: ['Απογεύματα'],
    gradeGoal: '7+',
    goals: ['project'],
    rating: { score: 5.0, count: 3 },
    suggestedCourse: 'Αλληλεπίδραση Ανθρώπου-Υπολογιστή',
    suggestedMessage:
      'Γεια σου Ιωάννα! Ψάχνω κάποιον με UI Design για την εργασία της Αλληλεπίδρασης Ανθρώπου-Υπολογιστή. Εγώ μπορώ να γράψω τον κώδικα. Κάνουμε ομάδα;',
    autoReply:
      'Γεια σου Δημήτρη! Ναι! Έχω ήδη κάποια πρώτα σχέδια στο Figma, σου στέλνω το link.',
  },
  {
    id: 8,
    name: 'Κώστας Βασιλείου',
    vocative: 'Κώστα',
    initials: 'ΚΒ',
    avatarColor: 'bg-lime-600',
    department: 'Πληροφορική',
    year: '3ο έτος',
    skills: [
      { name: 'Java', level: 80 },
      { name: 'SQL', level: 70 },
      { name: 'Στατιστική', level: 55 },
      { name: 'Docker', level: 50 },
    ],
    lookingFor: ['Machine Learning'],
    courses: ['Τεχνολογία Λογισμικού', 'Μηχανική Μάθηση', 'Βάσεις Δεδομένων', 'Αλληλεπίδραση Ανθρώπου-Υπολογιστή'],
    studyTimes: ['Βράδια'],
    gradeGoal: '8.5+',
    goals: ['project', 'study'],
    rating: null,
    suggestedCourse: 'Βάσεις Δεδομένων',
    suggestedMessage:
      'Γεια σου Κώστα! Έχουμε ακριβώς τα ίδια μαθήματα. Θέλεις να κάνουμε μαζί την εργασία των Βάσεων Δεδομένων; Εγώ ξέρω Python και SQL, εσύ Java.',
    autoReply:
      'Γεια σου Δημήτρη! Είμαι καινούριος στην εφαρμογή, χαίρομαι που μου έγραψες. Ναι, πάμε! Πότε σε βολεύει;',
  },
]

// Requests that other students sent to the user. Their match is calculated too.
export const incomingRequests = [
  {
    id: 101,
    name: 'Ελένη Μαρκοπούλου',
    vocative: 'Ελένη',
    initials: 'ΕΜ',
    avatarColor: 'bg-sky-500',
    department: 'Διοικητική Επιστήμη & Τεχνολογία',
    year: '3ο έτος',
    course: 'Τεχνολογία Λογισμικού',
    skills: [
      { name: 'React', level: 85 },
      { name: 'TypeScript', level: 75 },
      { name: 'Node.js', level: 70 },
    ],
    lookingFor: ['Python'],
    courses: ['Τεχνολογία Λογισμικού', 'Αλληλεπίδραση Ανθρώπου-Υπολογιστή'],
    studyTimes: ['Βράδια'],
    gradeGoal: '8.5+',
    goals: ['project'],
    rating: { score: 4.7, count: 6 },
    timeAgo: 'πριν από 2 ώρες',
    message:
      'Γεια! Χρειάζομαι κάποιον με Python για το backend στο project της Τεχνολογίας Λογισμικού. Ενδιαφέρεσαι;',
    autoReply:
      'Τέλεια! Χαίρομαι πολύ που δέχτηκες. Έφτιαξα ήδη ένα κοινό repo στο GitHub, πότε θες να κάνουμε ένα γρήγορο call;',
  },
  {
    id: 102,
    name: 'Γιάννης Σταθόπουλος',
    vocative: 'Γιάννη',
    initials: 'ΓΣ',
    avatarColor: 'bg-violet-500',
    department: 'Πληροφορική',
    year: '2ο έτος',
    course: 'Βάσεις Δεδομένων',
    skills: [
      { name: 'SQL', level: 80 },
      { name: 'PostgreSQL', level: 70 },
      { name: 'Java', level: 60 },
    ],
    lookingFor: ['Python'],
    courses: ['Βάσεις Δεδομένων', 'Τεχνολογία Λογισμικού'],
    studyTimes: ['Απογεύματα'],
    gradeGoal: '8+',
    goals: ['project'],
    rating: { score: 4.3, count: 3 },
    timeAgo: 'πριν από 5 ώρες',
    message:
      'Καλησπέρα! Ψάχνω ομάδα για την εργασία στις Βάσεις Δεδομένων. Έχω καλή εμπειρία σε SQL, μπορούμε να μοιράσουμε τα ερωτήματα.',
    autoReply:
      'Ωραία! Λέω να ξεκινήσουμε με το διάγραμμα ER αυτή την εβδομάδα. Σε βολεύει να βρεθούμε στη βιβλιοθήκη;',
  },
  {
    id: 103,
    name: 'Κατερίνα Λαμπρίδου',
    vocative: 'Κατερίνα',
    initials: 'ΚΛ',
    avatarColor: 'bg-teal-600',
    department: 'Στατιστική',
    year: '4ο έτος',
    course: 'Μηχανική Μάθηση',
    skills: [
      { name: 'R', level: 85 },
      { name: 'Pandas', level: 70 },
      { name: 'Στατιστική', level: 80 },
    ],
    lookingFor: ['Machine Learning'],
    courses: ['Μηχανική Μάθηση'],
    studyTimes: ['Πρωινά', 'Βράδια'],
    gradeGoal: '9+',
    goals: ['project', 'study'],
    rating: null,
    timeAgo: 'χθες',
    message:
      'Γεια σου! Θέλω συνεργάτη για το project της Μηχανικής Μάθησης. Εγώ αναλαμβάνω την ανάλυση των δεδομένων, εσύ τα μοντέλα;',
    autoReply:
      'Ευχαριστώ για την αποδοχή! Έχω ετοιμάσει τα γραφήματα της εξερευνητικής ανάλυσης, σου τα στέλνω αμέσως.',
  },
]

// How the user likes to meet. Shown on the Profile tab; not part of the score.
export const meetingPreferences = [
  { id: 'online', label: 'Online συναντήσεις' },
  { id: 'library', label: 'Στη βιβλιοθήκη' },
  { id: 'campus', label: 'Στη σχολή' },
]

export const activeMeetingPreferences = ['online']

// Options for the Profile tab.
export const studyTimeOptions = ['Πρωινά', 'Απογεύματα', 'Βράδια', 'Σαββατοκύριακα']
export const gradeGoalOptions = ['7+', '8+', '8.5+', '9+']
export const extraSkillsPool = [
  'UI Design',
  'React',
  'Στατιστική',
  'Java',
  'TypeScript',
  'Docker',
  'Figma',
  'R',
  'C++',
  'Python',
  'Machine Learning',
  'SQL',
]
export const extraCoursesPool = [
  'Τεχνολογία Λογισμικού',
  'Μηχανική Μάθηση',
  'Βάσεις Δεδομένων',
  'Αλληλεπίδραση Ανθρώπου-Υπολογιστή',
  'Αναλυτική Διαδικτύου',
  'Τεχνητή Νοημοσύνη',
]

// What the user wants a partner for. Used by the filter on the Suggestions tab.
export const goalOptions = [
  { id: 'all', label: 'Όλα' },
  { id: 'project', label: 'Project' },
  { id: 'study', label: 'Διάβασμα' },
]
