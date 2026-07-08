import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { ChevronRight, ExternalLink, Github } from 'lucide-react';
import './Portfolio.css';

const Portfolio = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: 'Traker',
      subtitle: 'Ride Booking & Driver Management',
      description: 'A comprehensive ride-booking application with real-time driver tracking, push notifications, and seamless user experience.',
      image: 'https://via.placeholder.com/400x300?text=Traker+App',
      technologies: ['Flutter', 'Firebase', 'REST API', 'Google Maps', 'Push Notifications'],
      achievements: [
        'Manages 10,000+ bookings per month',
        'Real-time GPS tracking for 500+ drivers',
        'Push notification system for instant updates'
      ],
      links: {
        appStore: '#',
        playStore: '#',
        github: '#'
      }
    },
    {
      id: 2,
      title: 'ShopSphere',
      subtitle: 'E-Commerce Platform',
      description: 'Full-featured e-commerce app with product catalog, shopping cart, payment processing, and order management.',
      image: 'https://via.placeholder.com/400x300?text=ShopSphere+App',
      technologies: ['Flutter', 'GraphQL', 'BLoC', 'Stripe', 'Strapi CMS'],
      achievements: [
        '80%+ test coverage with TDD',
        'Zero payment processing failures',
        '100+ products in catalog'
      ],
      links: {
        appStore: '#',
        playStore: '#',
        github: '#'
      }
    },
    {
      id: 3,
      title: 'VillaMate Pro',
      subtitle: 'Hospitality Management',
      description: 'Property management and guest communication platform for hospitality businesses with analytics and automation.',
      image: 'https://via.placeholder.com/400x300?text=VillaMate+Pro',
      technologies: ['Flutter', 'Firestore', 'MVVM', 'Firebase Analytics', 'Crashlytics'],
      achievements: [
        '40% crash reduction via Crashlytics',
        'Real-time guest communication',
        'Advanced analytics dashboard'
      ],
      links: {
        appStore: '#',
        playStore: '#',
        github: '#'
      }
    },
    {
      id: 4,
      title: 'TeamUp Live',
      subtitle: 'Real-Time Collaboration',
      description: 'Team collaboration platform with real-time messaging, presence indicators, and instant notifications.',
      image: 'https://via.placeholder.com/400x300?text=TeamUp+Live',
      technologies: ['Flutter', 'Riverpod', 'WebSockets', 'FCM', 'Presence API'],
      achievements: [
        'Supports 10,000+ concurrent users',
        'Sub-100ms message latency',
        'Real-time presence indicators'
      ],
      links: {
        appStore: '#',
        playStore: '#',
        github: '#'
      }
    },
    {
      id: 5,
      title: '123 Meditation',
      subtitle: 'Wellness & Meditation',
      description: 'Mindfulness app featuring guided meditations, progress tracking, and offline audio playback capabilities.',
      image: 'https://via.placeholder.com/400x300?text=123+Meditation',
      technologies: ['Flutter', 'Supabase', 'Crashlytics', 'Audio Player', 'Offline Storage'],
      achievements: [
        'Beautiful UI/UX design',
        '500+ meditation sessions',
        'Offline functionality for all content'
      ],
      links: {
        appStore: '#',
        playStore: '#',
        github: '#'
      }
    }
  ];

  return (
    <div className="portfolio">
      {/* Navigation */}
      <nav className="navbar navbar-expand-lg navbar-light bg-white sticky-top shadow-sm">
        <div className="container-lg">
          <a className="navbar-brand fw-bold" href="#home">
            VV
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link" href="#projects">Projects</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#about">About</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#skills">Skills</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#contact">Contact</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section py-5 text-center" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
        <div className="container-lg py-5">
          <h1 className="display-4 fw-bold mb-3">Vishnu Variyamkandy</h1>
          <p className="lead mb-4">Senior Flutter Developer | Mobile App Expert</p>
          <p className="text-light mb-4">Building production-ready, scalable mobile applications with clean architecture and beautiful UI</p>
          <button className="btn btn-light btn-lg">
            View My Projects <ChevronRight className="ms-2" style={{ width: '20px', height: '20px' }} />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-5 bg-light">
        <div className="container-lg">
          <h2 className="text-center mb-5 fw-bold">About Me</h2>
          <div className="row align-items-center">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <p className="lead">
                I'm a Senior Flutter Developer with <strong>4 years of hands-on experience</strong> shipping 10+ production applications to Google Play Store and Apple App Store.
              </p>
              <p>
                Specialized in <strong>Clean Architecture, MVVM patterns, Firebase integration, and test-driven development</strong>. I build scalable, maintainable applications that users love.
              </p>
              <div className="mt-4">
                <a href="#" className="btn btn-primary">Download Resume</a>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="row g-4">
                <div className="col-sm-6">
                  <div className="stat-card p-4 text-center bg-white rounded shadow-sm">
                    <h3 className="text-primary fw-bold">10+</h3>
                    <p className="text-muted">Production Apps</p>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="stat-card p-4 text-center bg-white rounded shadow-sm">
                    <h3 className="text-primary fw-bold">4</h3>
                    <p className="text-muted">Years Experience</p>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="stat-card p-4 text-center bg-white rounded shadow-sm">
                    <h3 className="text-primary fw-bold">40%</h3>
                    <p className="text-muted">Crash Reduction</p>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="stat-card p-4 text-center bg-white rounded shadow-sm">
                    <h3 className="text-primary fw-bold">80%+</h3>
                    <p className="text-muted">Test Coverage</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-5">
        <div className="container-lg">
          <h2 className="text-center mb-5 fw-bold">Featured Projects</h2>
          <div className="row g-4">
            {projects.map((project) => (
              <div key={project.id} className="col-lg-4 col-md-6">
                <div 
                  className="project-card card h-100 shadow-sm cursor-pointer project-card-hover"
                  onClick={() => setSelectedProject(project)}
                  style={{ cursor: 'pointer', transition: 'all 0.3s ease' }}
                >
                  <img src={project.image} className="card-img-top" alt={project.title} style={{ height: '200px', objectFit: 'cover' }} />
                  <div className="card-body">
                    <h5 className="card-title">{project.title}</h5>
                    <p className="card-text text-muted small">{project.subtitle}</p>
                    <div className="mb-3">
                      {project.technologies.slice(0, 3).map((tech, idx) => (
                        <span key={idx} className="badge bg-primary me-2 mb-2">{tech}</span>
                      ))}
                    </div>
                  </div>
                  <div className="card-footer bg-transparent">
                    <button className="btn btn-sm btn-outline-primary w-100">
                      View Details <ChevronRight style={{ width: '16px', height: '16px' }} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-5 bg-light">
        <div className="container-lg">
          <h2 className="text-center mb-5 fw-bold">Technical Skills</h2>
          <div className="row g-4">
            <div className="col-lg-3 col-md-6">
              <div className="skill-card p-4 bg-white rounded shadow-sm">
                <h5 className="mb-3">Mobile Development</h5>
                <div className="skill-tags">
                  <span className="badge bg-light text-dark me-2 mb-2">Flutter</span>
                  <span className="badge bg-light text-dark me-2 mb-2">Dart</span>
                  <span className="badge bg-light text-dark me-2 mb-2">Android</span>
                  <span className="badge bg-light text-dark mb-2">iOS</span>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="skill-card p-4 bg-white rounded shadow-sm">
                <h5 className="mb-3">State Management</h5>
                <div className="skill-tags">
                  <span className="badge bg-light text-dark me-2 mb-2">BLoC</span>
                  <span className="badge bg-light text-dark me-2 mb-2">Provider</span>
                  <span className="badge bg-light text-dark me-2 mb-2">Riverpod</span>
                  <span className="badge bg-light text-dark mb-2">Cubit</span>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="skill-card p-4 bg-white rounded shadow-sm">
                <h5 className="mb-3">Backend & APIs</h5>
                <div className="skill-tags">
                  <span className="badge bg-light text-dark me-2 mb-2">Firebase</span>
                  <span className="badge bg-light text-dark me-2 mb-2">REST API</span>
                  <span className="badge bg-light text-dark me-2 mb-2">GraphQL</span>
                  <span className="badge bg-light text-dark mb-2">WebSockets</span>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="skill-card p-4 bg-white rounded shadow-sm">
                <h5 className="mb-3">Tools & DevOps</h5>
                <div className="skill-tags">
                  <span className="badge bg-light text-dark me-2 mb-2">Git</span>
                  <span className="badge bg-light text-dark me-2 mb-2">GitHub</span>
                  <span className="badge bg-light text-dark me-2 mb-2">CI/CD</span>
                  <span className="badge bg-light text-dark mb-2">Agile</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-5">
        <div className="container-lg text-center">
          <h2 className="mb-4 fw-bold">Get In Touch</h2>
          <p className="lead mb-4">Let's discuss your next project or opportunity</p>
          <a href="mailto:vishnu29variyamkandy@gmail.com" className="btn btn-primary btn-lg me-3">
            Send Email
          </a>
          <a href="https://linkedin.com" className="btn btn-outline-primary btn-lg">
            Connect on LinkedIn
          </a>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header border-bottom">
                <h5 className="modal-title">{selectedProject.title}</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setSelectedProject(null)}
                ></button>
              </div>
              <div className="modal-body">
                <img src={selectedProject.image} className="img-fluid mb-4" alt={selectedProject.title} style={{ borderRadius: '8px' }} />
                <p className="text-muted mb-3">{selectedProject.subtitle}</p>
                <p>{selectedProject.description}</p>
                
                <h6 className="fw-bold mt-4 mb-3">Technologies</h6>
                <div className="mb-4">
                  {selectedProject.technologies.map((tech, idx) => (
                    <span key={idx} className="badge bg-primary me-2 mb-2">{tech}</span>
                  ))}
                </div>

                <h6 className="fw-bold mb-3">Key Achievements</h6>
                <ul className="list-unstyled mb-4">
                  {selectedProject.achievements.map((achievement, idx) => (
                    <li key={idx} className="mb-2">
                      <ChevronRight className="me-2" style={{ width: '16px', height: '16px', color: '#667eea' }} />
                      {achievement}
                    </li>
                  ))}
                </ul>

                <h6 className="fw-bold mb-3">Links</h6>
                <div className="d-flex gap-2 flex-wrap">
                  <a href={selectedProject.links.appStore} className="btn btn-sm btn-outline-primary">
                    <ExternalLink style={{ width: '16px', height: '16px' }} className="me-1" /> App Store
                  </a>
                  <a href={selectedProject.links.playStore} className="btn btn-sm btn-outline-primary">
                    <ExternalLink style={{ width: '16px', height: '16px' }} className="me-1" /> Play Store
                  </a>
                  <a href={selectedProject.links.github} className="btn btn-sm btn-outline-primary">
                    <Github style={{ width: '16px', height: '16px' }} className="me-1" /> GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Portfolio;
