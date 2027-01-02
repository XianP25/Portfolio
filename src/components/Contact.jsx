import emailjs from '@emailjs/browser'
import { useState } from 'react'
import { FiGithub, FiLinkedin, FiMail, FiMapPin, FiPhone, FiSend } from 'react-icons/fi'
import './Contact.css'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [isSending, setIsSending] = useState(false)
  const [toast, setToast] = useState(null)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSending(true)
    setToast(null)

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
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
          subject: formData.subject,
          message: formData.message,
          reply_to: formData.email,
          to_email: 'Xtianp001@gmail.com'
        },
        publicKey
      )
      setToast({ type: 'success', message: "Message sent successfully! I'll get back to you soon." })
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch (error) {
      console.error(error)
      setToast({ type: 'error', message: 'Message could not be sent. Please try again.' })
    } finally {
      setIsSending(false)
    }
  }

  const contactInfo = [
    {
      icon: FiMail,
      label: 'Email',
      value: 'Xtianp001@gmail.com',
      link: 'mailto:Xtianp001@gmail.com'
    },
    {
      icon: FiPhone,
      label: 'Phone',
      value: '+63969 362 5897',
      link: 'tel:+639693625897'
    },
    {
      icon: FiMapPin,
      label: 'Location',
      value: 'Floridablanca, Pampanga, Philippines',
      link: 'https://www.google.com/maps/place/Floridablanca,+Pampanga/@14.9635232,120.4902091,12z/data=!4m6!3m5!1s0x3396611e6ff3e5cb:0x2ee84d32d4279035!8m2!3d14.9618998!4d120.4947084!16zL20vMDU0M2Ri?entry=ttu&g_ep=EgoyMDI2MDYxMy4wIKXMDSoASAFQAw%3D%3D'
    }
  ]

  const socialLinks = [
    { icon: FiGithub, label: 'GitHub', url: 'https://github.com/XianP25' },
    { icon: FiLinkedin, label: 'Professional Profile', url: 'https://profile.indeed.com/?hl=en_PH&co=PH&from=gnav-title-webapp' }
  ]

  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-description">
        
        </p>

        <div className="contact-content">
          <div className="contact-info">
            <h3 className="info-title">Contact Information</h3>
            <p className="info-description">
              Reach out to me through any of these channels. I'm always excited to discuss new opportunities and collaborations.
            </p>

            <div className="contact-methods">
              {contactInfo.map((info, idx) => {
                const Icon = info.icon
                return (
                  <button
                    key={idx}
                    type="button"
                    className="contact-method"
                    onClick={() => {
                      if (info.label === 'Location') {
                        window.open(info.link, '_blank', 'noopener,noreferrer')
                      } else {
                        window.location.assign(info.link)
                      }
                    }}
                  >
                    <div className="method-icon">
                      <Icon />
                    </div>
                    <div className="method-content">
                      <p className="method-label">{info.label}</p>
                      <p className="method-value">{info.value}</p>
                    </div>
                  </button>
                )
              })}
            </div>

            <div className="social-links">
              <h4>Connect With Me</h4>
              <div className="social-icons">
                {socialLinks.map((social, idx) => {
                  const Icon = social.icon
                  return (
                    <button
                      key={idx}
                      type="button"
                      className="social-icon"
                      aria-label={social.label}
                      onClick={() => window.open(social.url, '_blank', 'noopener,noreferrer')}
                    >
                      <Icon />
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your.email@example.com"
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="What's this about?"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                placeholder="Tell me more about your project or inquiry..."
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary btn-submit" disabled={isSending}>
              {isSending ? (
                <>
                  <span className="send-spinner" aria-hidden="true"></span>
                  Sending...
                </>
              ) : (
                <>
                  <FiSend /> Send Message
                </>
              )}
            </button>

            {toast && (
              <div
                className={`toast-message ${toast.type}`}
                role={toast.type === 'error' ? 'alert' : 'status'}
                onAnimationEnd={(event) => {
                  if (event.animationName === 'toastFade') setToast(null)
                }}
              >
                {toast.message}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}
