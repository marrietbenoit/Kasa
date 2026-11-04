import { useState } from 'react'
import '../styles/Collapse.css'

function Collapse({ title, children }) {
  // Keep track of whether the dropdown is open or closed
  const [isOpen, setIsOpen] = useState(false)

  // Display the title and toggle the content when the button is clicked
  return (
    <section className={`collapse ${isOpen ? 'open' : ''}`}>
      <button
        className="collapse__header"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
      >
        <h2>{title}</h2>
        <span className="collapse__arrow" aria-hidden="true">
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M5 15L12 8L19 15"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
</span>
      </button>

      <div className="collapse__content">
        {children}
      </div>
    </section>
  )
}

export default Collapse