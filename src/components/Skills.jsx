import {
  FiCode,
  FiServer,
  FiDatabase,
  FiShare2,
  FiTool,
  FiCalendar,
  FiMonitor,
  FiZap,
  FiLock,
  FiKey,
  FiLayers,
  FiGrid,
  FiCoffee,
  FiTerminal
} from 'react-icons/fi'
import {
  SiReact,
  SiHtml5,
  SiJavascript,
  SiPhp,
  SiNextdotjs,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiGit,
  SiN8N,
  SiPython,
  SiClaude,
  SiDotnet,
  SiUbuntu,
  SiXampp
} from 'react-icons/si'
import { VscCode, VscOpenai } from 'react-icons/vsc'
import {
  DiVisualstudio
} from "react-icons/di";
import './Skills.css'

export default function Skills() {
  const skillCategories = [
    {
      category: 'Frontend Development',
      description: 'Building responsive and performant user interfaces.',
      icon: FiCode,
      accent: 'blue',
      skills: [
        { name: 'React', experience: '1 year', level: 72, icon: SiReact },
        { name: 'HTML/CSS', experience: '2 years, 3 months', level: 82, icon: SiHtml5 },
        { name: 'JavaScript', experience: '1 year, 5 months', level: 78, icon: SiJavascript },
        { name: 'PHP', experience: '1 year', level: 68, icon: SiPhp },
        { name: 'Responsive Design', experience: '1 year, 2 months', level: 74, icon: FiMonitor },
        { name: 'Web Performance', experience: '1 year, 1 month', level: 70, icon: FiZap },
        { name: 'Next.js', experience: '6 months', level: 58, icon: SiNextdotjs },
        { name: 'TypeScript', experience: '6 months', level: 55, icon: SiTypescript }
      ]
    },
    {
      category: 'Backend Development',
      description: 'Developing server-side logic, APIs, and secure applications.',
      icon: FiServer,
      accent: 'purple',
      skills: [
        { name: 'Node.js', experience: '1 year, 6 months', level: 76, icon: SiNodedotjs },
        { name: 'Express.js', experience: '1 year', level: 72, icon: SiExpress },
        { name: 'RESTful APIs', experience: '1 year', level: 70, icon: FiLayers },
        { name: 'Database Design', experience: '1 year, 3 months', level: 68, icon: FiDatabase },
        { name: 'Authentication', experience: '10 months', level: 64, icon: FiLock },
        { name: 'Authorization', experience: '10 months', level: 64, icon: FiKey }
      ]
    },
    {
      category: 'Database Management',
      description: 'Working with relational databases and data modeling.',
      icon: FiDatabase,
      accent: 'green',
      skills: [
        { name: 'SQL', experience: '2 years, 1 month', level: 82, icon: FiDatabase },
        { name: 'MySQL', experience: '2 years, 1 month', level: 82, icon: SiMysql },
        { name: 'Toad for Oracle', experience: '6 months', level: 67, icon: FiDatabase },
        { name: 'Supabase', experience: '1 year, 1 month', level: 72, icon: FiDatabase }
      ]
    },
    {
      category: 'Automation & Integration',
      description: 'Automating workflows and connecting applications.',
      icon: FiShare2,
      accent: 'orange',
      skills: [
        { name: 'n8n Workflow Automation', experience: '3 month', level: 48, icon: SiN8N }
      ]
    }
  ]

  const developmentTools = [
    { name: 'Git & GitHub', experience: '1 year', level: 68, icon: SiGit },
    { name: 'Visual Studio Code', experience: '3 years, 2 months', level: 88, icon: VscCode },
    { name: 'Visual Studio 2022', experience: '1 year, 6 months', level: 72, icon: DiVisualstudio },
    { name: 'Application Deployment', experience: '8 months', level: 58, icon: FiShare2 },
    { name: 'Software Testing & Debugging', experience: '1 year, 6 months', level: 72, icon: FiTool }
  ]

  const technologyGroups = [
    {
      title: 'Language',
      icon: FiGrid,
      accent: 'purple',
      items: [
        { name: 'Python', icon: SiPython },
        { name: 'Java', icon: FiCoffee },
        { name: 'Visual Basic', icon: FiGrid },
        { name: 'JavaScript', icon: SiJavascript },
        { name: 'PHP', icon: SiPhp },
        { name: 'SQL', icon: FiDatabase }
      ]
    },
    {
      title: 'Frameworks & Libraries',
      icon: FiCode,
      accent: 'cyan',
      items: [
        { name: 'React', icon: SiReact },
        { name: 'Node.js', icon: SiNodedotjs },
        { name: 'MySQL', icon: SiMysql },
        { name: 'Express', icon: SiExpress },
        { name: '.NET 9', icon: SiDotnet }
      ]
    },
    {
      title: 'Databases & Tools',
      icon: FiDatabase,
      accent: 'orange',
      items: [
        { name: 'MySQL', icon: SiMysql },
        { name: 'XAMPP', icon: SiXampp },
        { name: 'Supabase', icon: FiDatabase },
        { name: 'Claude Agent', icon: SiClaude },
        { name: 'ChatGPT Agent', icon: VscOpenai },
        { name: 'Visual Studio 2022', icon: DiVisualstudio },
        { name: 'VS Code', icon: VscCode }
      ]
    },
    {
      title: 'Operating System',
      icon: FiMonitor,
      accent: 'blue',
      items: [
        { name: 'Windows 11', icon: FiMonitor },
        { name: 'Ubuntu', icon: FiServer }
      ]
    }
  ]

  return (
    <section className="skills-section" id="skills">
      <div className="container">
        <h2 className="section-title skills-page-title">
         
          Skills &amp; Experience
        </h2>
        <p className="section-description">
          Technologies, tools, and practices I've worked with, along with my experience duration.
        </p>

        <div className="technology-overview">
          {technologyGroups.map((group) => {
            const GroupIcon = group.icon
            return (
              <article key={group.title} className={`technology-card accent-${group.accent}`}>
                <div className="technology-heading">
                  <span className="technology-icon" aria-hidden="true"><GroupIcon /></span>
                  <h3>{group.title}</h3>
                </div>
                <div className="technology-items">
                  {group.items.map((item) => {
                    const ItemIcon = item.icon
                    return (
                      <span className="technology-item" key={item.name}>
                        {ItemIcon ? (
                          <span className="technology-item-icon" aria-hidden="true"><ItemIcon /></span>
                        ) : null}
                        {item.name}
                      </span>
                    )
                  })}
                </div>
              </article>
            )
          })}
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, index) => {
            const CategoryIcon = category.icon
            return (
              <article key={category.category} className={`skill-category accent-${category.accent}`}>
                <div className="category-heading">
                  <span className="category-icon" aria-hidden="true"><CategoryIcon /></span>
                  <div>
                    <h3 className="category-title">{category.category}</h3>
                    <p className="category-description">{category.description}</p>
                  </div>
                </div>

                <div className="skills-list">
                  {category.skills.map((skill) => (
                    <div className="skill-item" key={skill.name}>
                      <div className="skill-header">
                        <span className="skill-icon" aria-hidden="true">
                          <skill.icon />
                        </span>
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-experience">
                          <FiCalendar aria-hidden="true" /> {skill.experience}
                        </span>
                        <span className="skill-meter" aria-hidden="true">
                          <span style={{ width: `${skill.level}%` }} />
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            )
          })}
        </div>

        <article className="additional-skills">
          <div className="category-heading tools-heading">
            <span className="category-icon tools-icon" aria-hidden="true"><FiTool /></span>
            <div>
              <h3 className="section-subtitle">Development Tools &amp; Practices</h3>
              <p className="category-description">
                Tools and practices for version control, development, deployment, and quality assurance.
              </p>
            </div>
          </div>

          <div className="development-tools">
            {developmentTools.map((tool) => (
              <div className="tool-row" key={tool.name}>
                <span className="tool-name">
                  <span className="skill-icon" aria-hidden="true"><tool.icon /></span>
                  {tool.name}
                </span>
                <span className="skill-experience">
                  <FiCalendar aria-hidden="true" /> {tool.experience}
                </span>
                <span className="tool-meter" aria-hidden="true">
                  <span style={{ width: `${tool.level}%` }} />
                </span>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  )
}
