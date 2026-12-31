import { useEffect, useState } from 'react';
import './Projects.css';
import TaskManagementAppImage from '../attachment/TaskManagement.png'; // Import the image
import IMSImage from '../attachment/I-ms.jpeg';
import DocumentWarehouseImage from '../attachment/DW.jpeg';
import DCPImage from '../attachment/DCP.jpeg';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: 'Task Management App',
      description: 'A simple task management application built with React and Node.js.',
      image: TaskManagementAppImage, // Use the imported image
      technologies: ['React', 'Node.js', 'Express', 'MySQL'],
      category: 'Web',
      categoryLabel: 'TASK MANAGEMENT',
      functionality: ['Create and manage tasks', 'Track task progress', 'GitHub project integration'],
      link: '#',
      github: 'https://github.com/XianP25/Task-Management-Project'
    },
    {
      id: 2,
      title: 'I-Mantenance System',
      description: 'Maintenance reporting system for submitting issues and problems to engineers for resolution.',
      image: IMSImage,
      technologies: ['Next.js','Tailwind CSS', 'App Router', 'TOAD'],
      category: 'Enterprise',
      categoryLabel: 'MAINTENANCE SYSTEM',
      functionality: ['Submit maintenance reports', 'Route problems to engineers', 'Track issue resolution'],
      link: 'https://app.cpf-phil.com/ims/login?callbackUrl=%2Fims%2F',
      github: '#'
    },
    {
      id: 3,
      title: 'Document Warehouse',
      description: 'Document storage system with QR codes for locating document positions.',
      image: DocumentWarehouseImage,
      technologies: ['Next.js', 'Tailwind CSS', 'App Router', 'TOAD', 'Third-Party API'],
      category: 'Enterprise',
      categoryLabel: 'MANAGEMENT SYSTEM',
      functionality: [
        'Store and organize documents',
        'Attach location QR codes',
        'Locate document positions',
        'Integrate with third-party APIs for external document workflows'
      ],
      link: 'https://app.cpf-phil.com/document_warehouse/login?callbackUrl=%2Fdocument_warehouse%2F',
      github: '#'
    },
    {
      id: 4,
      title: 'Direct Credit Payment System',
      description: 'Direct credit payment system with a 7-level approval workflow.',
      image: DCPImage,
      technologies: ['Next.js', 'Tailwind CSS', 'App Router', 'TOAD', 'n8n'],
      category: 'Enterprise',
      categoryLabel: 'PAYMENT SYSTEM',
      functionality: [
        'Process direct credit payments',
        'Manage 7-level approvals',
        'Send automated email notifications to approvers',
        'Determine the final approver based on scheduled approval time'
      ],
      link: 'https://app.cpf-phil.com/dcp/login?callbackUrl=%2Fdcp%2F',
      github: '#'
    },
    // ...other projects
  ]

  const categories = ['All', ...new Set(projects.map((project) => project.category))];
  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((project) => project.category === activeCategory);

  useEffect(() => {
    if (!selectedProject) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };

    document.addEventListener('keydown', closeOnEscape);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', closeOnEscape);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);
  
  return (
   <section className="projects-section" id="projects">
  <div className="container">
    <h2 className="section-title">Featured Projects</h2>
    <p className="section-description">
      Aspiring Software Engineer — passionate about crafting future‑ready projects with clean, efficient code and innovative problem‑solving using modern technologies.
    </p>

    <div className="project-filters" aria-label="Filter projects">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={`filter-button ${activeCategory === category ? 'active' : ''}`}
          onClick={() => setActiveCategory(category)}
          aria-pressed={activeCategory === category}
        >
          {category}
        </button>
      ))}
    </div>

    <div className="projects-grid">
      {filteredProjects.map((project) =>
        project.title ? (
          <div
            key={project.id}
            className="project-card card"
            role={project.link !== '#' ? 'link' : undefined}
            tabIndex={project.link !== '#' ? 0 : undefined}
            onClick={() => {
              if (project.link !== '#') {
                window.location.assign(project.link);
              }
            }}
            onKeyDown={(event) => {
              if (project.link !== '#' && (event.key === 'Enter' || event.key === ' ')) {
                event.preventDefault();
                window.location.assign(project.link);
              }
            }}
          >
            {project.image && (
              <div className="project-preview">
                <div className="browser-chrome" aria-hidden="true">
                  <div className="browser-dots"><i /><i /><i /></div>
                  <div className="browser-address" />
                </div>
                <img src={project.image} alt={project.title} className="project-image" />
                <span className="featured-badge">● Featured</span>
              </div>
            )}
            <div className="project-card-body">
              <span className="project-category">{project.categoryLabel}</span>
              <h3 className="project-title">{project.title}</h3>

              <button
                type="button"
                className="details-button"
                onClick={(event) => {
                  event.stopPropagation();
                  setSelectedProject(project);
                }}
              >
                View Details ↗
              </button>
            </div>
          </div>
        ) : null
      )}
    </div>

    {selectedProject && (
      <div
        className="project-modal-backdrop"
        role="presentation"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) setSelectedProject(null);
        }}
      >
        <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
          <button
            type="button"
            className="modal-close"
            aria-label="Close project details"
            onClick={() => setSelectedProject(null)}
          >
            ×
          </button>
          <img src={selectedProject.image} alt="" className="modal-image" />
          <div className="modal-content">
            <span className="modal-category">{selectedProject.category}</span>
            <h3 id="project-modal-title">{selectedProject.title}</h3>
            <p>{selectedProject.description}</p>
            <h4>Functionality</h4>
            <ul>
              {selectedProject.functionality.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="project-tech">
              {selectedProject.technologies.map((tech) => (
                <span key={tech} className="tech-badge">{tech}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    )}
  </div>
</section>

  )
}
