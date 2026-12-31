import { useRef, useState } from 'react'
import Brand from './Brand'

const links = [
  ['Home', '/#home'],
  ['Rooms', '/#stay'],
  ['Food', '/#dining'],
  ['Meditation', '/#amenities'],
  ['Contact Us', '#contact'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)

  return (
    <header
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={event => {
        if (open && event.key === 'Escape') {
          setOpen(false)
          toggle.current.focus()
        }
      }}
    >
      <a href="/#home" aria-label="Sneh Basera home"><Brand /></a>
      <button
        ref={toggle}
        type="button"
        className="menu"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        aria-controls="navigation"
        onClick={() => setOpen(!open)}
      >
        <span aria-hidden="true" />
      </button>
      <nav id="navigation" className={open ? 'open' : ''} aria-label="Main"
        onClick={() => setOpen(false)}>
        {links.map(([label, href]) => (
          <a key={href} href={href}>{label}</a>
        ))}
      </nav>
    </header>
  )
}
