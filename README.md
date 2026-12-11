# StudyBuddy Matcher

Interactive mockup for the Web Analytics course (AUEB). The app text is in Greek.

**Current version: V2 (HW2).** V2 was built from the feedback of our five reviewer teams. What they said, what we
changed and why is in **[REPORT.md](REPORT.md)**.

StudyBuddy Matcher helps university students find partners for semester projects and studying. A recommender system
suggests classmates whose skills complement yours ("I know Python, I need someone who knows UI Design"), who take the
same courses, study at the same hours and aim for a similar grade.

This is a mockup: there is no backend and the students are invented (`src/data/mockData.js`). Since V2, however, the
match scores are **calculated live** from the profiles (`src/data/recommender.js`), so changing your profile changes
the suggestions.

## Run it

```bash
npm install
npm run dev
```

Then open the address that Vite prints, usually http://localhost:5173. On a laptop the app appears as a phone next to a
short guide. It also works full screen on a real phone.

## What you can try

| Tab | What it shows |
| --- | --- |
| Προτάσεις | A short "how it works" intro, then recommended students ranked by match score. Filters: Project / Διάβασμα, course, "Ξέρει" (a skill you are looking for), saved. Each card shows the partner's rating from past collaborations; «Γιατί αυτή η πρόταση;» explains each of the four scores in words. «Στείλε αίτημα» opens a request with message templates. |
| Αιτήματα | Incoming requests (accept, decline, reset), sent requests (cancel or simulated acceptance), and partners: open the **Συνομιλία** (it starts empty, with suggested first messages that you can edit before sending) and **rate the collaboration** with 1–5 stars. |
| Προφίλ | Skills and levels, what you are looking for, courses, study times (multiple choice), grade goal (single choice), meeting preferences. Every change updates the suggestions immediately; the top suggestion is shown at the top. |
| Αλγόριθμος | A plain-language summary first and your current ranking; the maths (cosine similarity, a live worked example, the other three scores) are one tap away. |

The moon / sun button at the top right switches between light and dark mode.

## Intelligent component

A recommender system. For every student it computes four scores from 0 to 100% and the match is their average:

| Score | How |
| --- | --- |
| Skills | Cosine similarity between the vector of skills you are **looking for** and the vector of skills the other student **knows** (their level, 0–1). Complementary profiles score high. |
| Courses | Common courses ÷ number of courses of the student with fewer. |
| Study times | Common study times ÷ number of study times of the student with fewer. |
| Grade goal | 100% for the same goal, minus 33% per grade point of difference. |

Ratings from past partners are shown on the cards but are **not** part of the score, so new users are not penalised.

## Project structure

```
src/
  data/mockData.js        sample students, requests and profile options
  data/recommender.js     the recommender: the four scores, the match and the plain-language reasons
  components/             MobileShell, BottomNav, StudentCard, ConnectModal, ChatModal and small UI pieces
  pages/                  Discover, Requests, Profile, MLLogic (one file per tab)
  App.jsx                 shared state; runs the recommender on every profile change
  theme.js, index.css     light / dark theme
REPORT.md                 HW2 report: reviewer feedback and the changes in V2
```

Built with React 19, Vite, Tailwind CSS 4 and lucide-react icons.

## Ομάδα

| Όνομα | ΑΜ |
|---|---|
| Σταύρος Σκοπελίτης | 3230191 |
| Οδυσσέας Ψυχογιός | 3230231 |
| Χριστίνα Καραγιάννη | 3220067 |
