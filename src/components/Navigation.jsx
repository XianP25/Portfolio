import { useEffect, useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import {
  CodeXml,
  UserRound,
  Layers3,
  BriefcaseBusiness,
  Route,
  Mail
} from 'lucide-react'
import './Navigation.css'

export default function Navigation({ scrolled }) {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const hash = window.location.hash.slice(1)
    if (!hash) return

    window.requestAnimationFrame(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' })
    })
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      window.history.pushState(null, '', `#${sectionId}`)
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsOpen(false)
  }

  const navLinks = [
    { label: 'About', id: 'about', icon: UserRound },
    { label: 'Skills', id: 'skills', icon: Layers3 },
    { label: 'Projects', id: 'projects', icon: BriefcaseBusiness },
    { label: 'Journey', id: 'journey', icon: Route },
    { label: 'Contact', id: 'contact', icon: Mail }
  ]

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <div className="logo">
          <span className="logo-text">Xtianp</span>
        </div>

        <button 
          className="menu-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>

        <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.id}>
              <button 
                className="nav-link"
                onClick={() => scrollToSection(link.id)}
              >
                <link.icon className="nav-link-icon" size={16} aria-hidden="true" />
                <span>{link.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
