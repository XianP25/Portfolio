import emailjs from '@emailjs/browser'
import { useEffect, useRef, useState } from 'react'
import {
  FiX,
  FiUser,
  FiTool,
  FiBriefcase,
  FiMapPin,
  FiFileText,
  FiEdit3,
  FiGithub,
  FiLinkedin,
  FiGlobe,
  FiServer,
  FiMessageCircle,
  FiCheckCircle
} from 'react-icons/fi'
import './Footer.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const [selectedService, setSelectedService] = useState(null)
  const [isSending, setIsSending] = useState(false)
  const [toast, setToast] = useState(null)
  const modalRef = useRef(null)
  const previousFocusRef = useRef(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    details: ''
  })

  useEffect(() => {
    if (!selectedService) return undefined

    previousFocusRef.current = document.activeElement

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setSelectedService(null)
    }

    const trapFocus = (event) => {
      if (event.key !== 'Tab' || !modalRef.current) return

      const focusable = modalRef.current.querySelectorAll(
        'button, input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
      if (!focusable.length) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    modalRef.current?.querySelector('button')?.focus()
    document.addEventListener('keydown', closeOnEscape)
    document.addEventListener('keydown', trapFocus)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('keydown', trapFocus)
      document.body.style.overflow = ''
      previousFocusRef.current?.focus()
    }
  }, [selectedService])

  useEffect(() => {
    if (!toast) return undefined
    const timeout = window.setTimeout(() => setToast(null), 4000)
    return () => window.clearTimeout(timeout)
  }, [toast])

  const openService = (service) => {
    setSelectedService(service)
    setFormData((previous) => ({
      ...previous,
      service
    }))
    setToast(null)
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((previous) => ({
      ...previous,
      [name]: value
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setIsSending(true)
    setToast(null)

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
      const templateId = import.meta.env.VITE_EMAILJS_SERVICE_TEMPLATE_ID
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

      if (!serviceId || !templateId || !publicKey) {
        throw new Error('EmailJS environment variables are not configured')
      }

      await emailjs.send(
        serviceId,
        templateId,
        {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          service: formData.service,
          details: formData.details,
          reply_to: formData.email,
          to_email: 'Xtianp001@gmail.com'
        },
        publicKey
      )
      setToast({ type: 'success', message: 'Service request sent successfully!' })
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        details: ''
      })
      setSelectedService(null)
    } catch (error) {
      console.error(error)
      setToast({ type: 'error', message: 'Service request could not be sent. Please try again.' })
    } finally {
      setIsSending(false)
    }
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              {[
                [FiUser, 'About Me', 'about'],
                [FiTool, 'Skills', 'skills'],
                [FiBriefcase, 'Projects', 'projects'],
                [FiMapPin, 'Journey', 'journey']
              ].map(([Icon, label, sectionId]) => (
                <li key={sectionId}>
                  <button
                    type="button"
                    className="footer-link-button"
                    onClick={() => document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    <Icon size={16} aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h4>Resources</h4>
            <ul className="footer-links">
              {[
                [FiFileText, 'Resume', () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })],
                [FiEdit3, 'Blog', () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })],
                [FiGithub, 'GitHub', () => window.open('https://github.com/XianP25', '_blank', 'noopener,noreferrer')],
                [FiLinkedin, 'LinkedIn', () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })]
              ].map(([Icon, label, action]) => (
                <li key={label}>
                  <button type="button" className="footer-link-button" onClick={action}>
                    <Icon size={16} aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h4>Services</h4>
            <ul className="footer-links">
              {[
                [FiGlobe, 'Web Development'],
                [FiServer, 'API Development'],
                [FiMessageCircle, 'Consultation'],
                [FiCheckCircle, 'Code Review']
              ].map(([Icon, service]) => (
                <li key={service}>
                  <button type="button" className="service-link" onClick={() => openService(service)}>
                    <Icon size={16} aria-hidden="true" />
                    <span>{service}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright">
            &copy; {currentYear} <span className="footer-name-placeholder">Christian Pangan</span>. All rights reserved.
          </p>
        </div>
      </div>

      {selectedService && (
        <div
          className="service-modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedService(null)
          }}
        >
          <div ref={modalRef} className="service-modal" role="dialog" aria-modal="true" aria-labelledby="service-modal-title">
            <button
              type="button"
              className="service-modal-close"
              aria-label="Close service request"
              onClick={() => setSelectedService(null)}
            >
              <FiX />
            </button>

            <div className="service-modal-heading">
              <span>Service Request</span>
              <h3 id="service-modal-title">{selectedService}</h3>
            </div>

            <form className="service-form" onSubmit={handleSubmit}>
              <label>
                Full Name
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                />
              </label>

              <div className="service-form-row">
                <label>
                  Email Address
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                  />
                </label>

                <label>
                  Phone Number
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Your phone number"
                  />
                </label>
              </div>

              <label>
                Service Needed
                <select name="service" value={formData.service} onChange={handleChange} required>
                  <option value="" disabled>Select a service</option>
                  <option>Web Development</option>
                  <option>API Development</option>
                  <option>Consultation</option>
                  <option>Code Review</option>
                </select>
              </label>

              <label>
                Project Details
                <textarea
                  name="details"
                  value={formData.details}
                  onChange={handleChange}
                  placeholder="Tell me what you need..."
                  rows="4"
                  required
                />
              </label>

              <button type="submit" className="service-submit" disabled={isSending}>
                {isSending ? (
                  <>
                    <span className="send-spinner" aria-hidden="true"></span>
                    Sending...
                  </>
                ) : (
                  'Send Service Request'
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {toast && (
        <div className={`toast-message ${toast.type}`} role={toast.type === 'error' ? 'alert' : 'status'}>
          {toast.message}
        </div>
      )}
    </footer>
  )
}
