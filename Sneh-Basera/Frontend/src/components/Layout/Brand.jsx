export default function Brand() {
  return (
    <span className="brand">
      Sneh Basera
      <small>Riverside Resort</small>
    </span>
  )
}

const paths = {
  stay: 'M2 11L12 3l10 8v9H2z M9 20v-7h6v7',
  river: 'M5 14a7 7 0 0 1 14 0 M12 2v3 M3 6l2 2 M21 6l-2 2 M2 17q5-4 10 0t10 0 M2 21q5-4 10 0t10 0',
  dining: 'M3 15a9 9 0 0 1 18 0z M12 6V3 M10 3h4 M2 18h20 M6 21h12',
  meditation: 'M12 21Q4 12 12 3q8 9 0 18 M12 21Q2 20 2 10q4 0 6 3 M12 21q10-1 10-11-4 0-6 3',
  grounds: 'M2 19L9 5l5 9 3-5 5 10z M6 11l3 1 3-1',
  gallery: 'M2 5h20v14H2z M2 17l6-6 6 6 3-3 5 5 M17 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
}

export function Icon({ name }) {
  return (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.1" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}
