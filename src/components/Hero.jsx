import { FiArrowDown, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import './Hero.css'

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      window.history.pushState(null, '', '#contact')
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="hero-section" id="hero">
      <div className="container hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            Hi, I'm a <span className="highlight">Entry Level Developer</span>
          </h1>
          <p className="hero-subtitle">
            Building elegant, performant applications with React, Node.js, and MySQL
          </p>
          <p className="hero-description">
            I specialize in creating responsive web applications with intuitive user interfaces 
            and robust backend systems. Passionate about clean code, problem-solving, and continuous learning.
          </p>

          <div className="hero-buttons">
            <button className="btn btn-primary" onClick={scrollToContact}>
              Get in Touch
            </button>
         {/*   <button className="btn btn-secondary">
              View My Work
            </button>*/}
          </div>

          <div className="hero-social">
            <span className="social-tooltip">
              <button type="button" className="social-link" aria-label="GitHub" onClick={() => window.open('https://github.com/XianP25', '_blank', 'noopener,noreferrer')}>
                <FiGithub />
              </button>
              <span className="social-tooltip-label" role="tooltip">GitHub</span>
            </span>
            <span className="social-tooltip">
              <button type="button" className="social-link" aria-label="Indeed" onClick={() => window.open('https://profile.indeed.com/?hl=en_PH&co=PH&from=gnav-title-webapp', '_blank', 'noopener,noreferrer')}>
                <FiLinkedin />
              </button>
              <span className="social-tooltip-label" role="tooltip">Indeed</span>
            </span>
            <span className="social-tooltip">
              <button type="button" className="social-link" aria-label="Email" onClick={() => window.open('mailto:xtianp001@gmail.com')}>
                <FiMail />
              </button>
              <span className="social-tooltip-label" role="tooltip">Email</span>
            </span>
          </div>
        </div>

        <button className="scroll-indicator" onClick={scrollToContact} aria-label="Scroll down">
          <FiArrowDown />
        </button>
      </div>
    </section>
  )
}
