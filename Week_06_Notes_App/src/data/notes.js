// Five sample notes. The id is used as the React key.
const notes = [
  {
    id: 1,
    title: 'Plan the week',
    body: 'Lectures Monday to Thursday, coding practice every evening, and a long study block on Saturday morning.',
    pinned: true,
  },
  {
    id: 2,
    title: 'React: components and props',
    body: 'A component is a function that returns JSX. Props flow down from parent to child and are read-only.',
    pinned: true,
  },
  {
    id: 3,
    title: 'Auditing revision',
    body: 'Go back over audit evidence and the difference between tests of controls and substantive procedures.',
    pinned: false,
  },
  {
    id: 4,
    title: 'Portfolio ideas',
    body: 'Add a dark mode screenshot to the README and write one sentence about what each project taught me.',
    pinned: false,
  },
  {
    id: 5,
    title: 'Workout schedule',
    body: 'Three strength sessions this week and a short walk on rest days.',
    pinned: false,
  },
]

export default notes
