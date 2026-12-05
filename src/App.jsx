import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);

  const lightboxImages = selectedProject
    ? [
        { src: selectedProject.image, label: `${selectedProject.name} main screen` },
        ...selectedProject.gallery.map((item) => ({
          src: item.src,
          label: item.label
        }))
      ]
    : [];

  const closeLightbox = () => setSelectedImageIndex(null);

  const showPreviousImage = () => {
    setSelectedImageIndex((current) =>
      current === 0 ? lightboxImages.length - 1 : current - 1
    );
  };

  const showNextImage = () => {
    setSelectedImageIndex((current) =>
      current === lightboxImages.length - 1 ? 0 : current + 1
    );
  };

  useEffect(() => {
    if (selectedImageIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") showNextImage();
      if (event.key === "ArrowLeft") showPreviousImage();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImageIndex, lightboxImages.length]);

  const skills = [
    {
      number: "01",
      title: "Programming Languages",
      description: "Building a strong foundation in programming and problem-solving.",
      items: ["C", "C++", "Python"]
    },
    {
      number: "02",
      title: "Frontend Development",
      description: "Creating responsive and user-friendly web interfaces.",
      items: ["HTML5", "CSS3", "JavaScript", "React"]
    },
    {
      number: "03",
      title: "Backend Development",
      description: "Working with server-side tools and application APIs.",
      items: ["Node.js", "Express.js", "REST APIs"]
    },
    {
      number: "04",
      title: "Databases",
      description: "Storing, organizing and managing application data.",
      items: ["MongoDB", "SQLite"]
    },
    {
      number: "05",
      title: "Data Science & Machine Learning",
      description: "Exploring data analysis, visualization and machine learning workflows.",
      items: ["Pandas", "Scikit-learn", "Matplotlib", "Streamlit"]
    },
    {
      number: "06",
      title: "Tools & Platforms",
      description: "Tools I use for development, experimentation and collaboration.",
      items: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Google Colab"]
    }
  ];

  const projects = [
    {
      number: "01",
      name: "AVELOR.",
      category: "FULL STACK WEB DEVELOPMENT",
      description:
        "A restaurant management platform featuring an interactive menu, online table reservations and an administrative dashboard.",
      technologies: [
        "React",
        "JavaScript",
        "CSS",
        "Node.js",
        "Express.js",
        "MongoDB"
      ],
      image: "/images/avelor-homepage.png",
      gallery: [
        { src: "/images/avelor-menu.png", label: "Interactive menu", number: "01" },
        { src: "/images/avelor-reservation.png", label: "Table reservations", number: "02" },
        { src: "/images/avelor-dashboard.png", label: "Management dashboard", number: "03" }
      ],
      features: [
        "Interactive restaurant menu with food categories and item presentation",
        "Table reservation interface for collecting booking details",
        "Admin dashboard for reviewing reservations and their statuses"
      ],
      githubUrl: "https://github.com/NadaMohamad-24/AVELOR-Restaurant-Website",
      liveUrl: "https://avelor-restaurant-website.vercel.app/",
      adminUrl: "https://avelor-restaurant-website.vercel.app/admin"
    },
    {
      number: "02",
      name: "GLOWÉ.",
      type: "CONCEPT PROJECT",
      category: "E-COMMERCE DEVELOPMENT",
      description:
        "A modern skincare e-commerce concept designed to showcase an elegant shopping experience, product collections, cart interface and order management.",
      technologies: [
        "React",
        "JavaScript",
        "CSS",
        "Node.js",
        "Express.js",
        "MongoDB"
      ],
      image: "/images/glowe-storefront.png",
      gallery: [
        { src: "/images/glowe-dashboard.png", label: "Admin dashboard concept", number: "01" },
        { src: "/images/glowe-orders.png", label: "Order management concept", number: "02" }
      ],
      features: [
        "Skincare storefront concept with curated product collections",
        "Shopping bag interface for a simple e-commerce journey",
        "Admin dashboard concept for reviewing customer orders",
        "Order-tracking screen showing the order progress"
      ],
githubUrl: "https://github.com/NadaMohamad-24/glowe-skincare-store-",
liveUrl: "https://glowe-skincare-store.vercel.app/",
adminUrl: "https://glowe-skincare-store.vercel.app/admin"
    }
  ];

  if (selectedProject) {
    return (
      <div className="portfolio project-detail-page">
        <nav className="navbar detail-navbar">
          <a href="#home" className="logo" onClick={() => setSelectedProject(null)}>NADA</a>
          <button className="detail-back" onClick={() => setSelectedProject(null)}>← Back to portfolio</button>
        </nav>

        <main className="project-detail-content">
          <p className="section-label">PROJECT DETAILS / {selectedProject.number}</p>
          <p className="project-category">{selectedProject.category}</p>
          <h1 className="detail-project-title">{selectedProject.name}</h1>
          <p className="detail-project-description">{selectedProject.description}</p>

          <div className="detail-tech-list">
            {selectedProject.technologies.map((tech) => <span key={tech}>{tech}</span>)}
          </div>

          <div className="detail-cover">
            <button
              type="button"
              className="lightbox-trigger lightbox-cover-trigger"
              onClick={() => setSelectedImageIndex(0)}
              aria-label={`Enlarge ${selectedProject.name} main screen`}
            >
              <img src={selectedProject.image} alt={`${selectedProject.name} main screen`} />
              <span className="image-zoom-hint">Click to enlarge ↗</span>
            </button>
          </div>

          {selectedProject.type === "CONCEPT PROJECT" && (
            <p className="image-note">PERSONAL CONCEPT · VISUAL SHOWCASE ONLY · NOT A LIVE ONLINE STORE</p>
          )}

          <div className="detail-gallery-heading">
            <div>
              <p className="section-label">SCREENS & FEATURES</p>
              <h2>Inside the <span>project.</span></h2>
            </div>
            <span>{String(selectedProject.gallery.length).padStart(2, "0")} SCREENS</span>
          </div>

          <div className="detail-gallery">
            {selectedProject.gallery.map((item) => (
              <figure className="detail-gallery-item" key={item.src}>
                <div className="detail-gallery-image">
                  <button
                    type="button"
                    className="lightbox-trigger"
                    onClick={() => setSelectedImageIndex(
                      selectedProject.gallery.findIndex((image) => image.src === item.src) + 1
                    )}
                    aria-label={`Enlarge ${selectedProject.name} ${item.label}`}
                  >
                    <img src={item.src} alt={`${selectedProject.name} ${item.label}`} loading="lazy" />
                    <span className="image-zoom-hint">View image ↗</span>
                  </button>
                </div>
                <figcaption><span>{item.label}</span><span>{item.number}</span></figcaption>
              </figure>
            ))}
          </div>

          <section className="detail-features-section">
            <p className="section-label">PROJECT HIGHLIGHTS</p>
            <h2>What I <span>built.</span></h2>
            <div className="detail-features-grid">
              {selectedProject.features.map((feature, index) => (
                <article className="detail-feature" key={feature}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{feature}</p>
                </article>
              ))}
            </div>
          </section>

          <div className="detail-project-actions">
            <p className="showcase-disclaimer">
              {selectedProject.liveUrl
                ? "This project is deployed and available online."
                : "Presented as a visual project case study."}
            </p>

            {selectedProject.liveUrl && (
              <a
                href={selectedProject.liveUrl}
                className="primary-btn"
              >
                Visit Live Website ↗
              </a>
            )}

            {selectedProject.githubUrl && (
              <a
                href={selectedProject.githubUrl}
                className="secondary-btn"
                target="_blank"
                rel="noreferrer"
                >
                View Source Code ↗
              </a>
            )}

            {selectedProject.adminUrl && (
              <a
                href={selectedProject.adminUrl}
                className="secondary-btn"
                target="_blank"
                rel="noreferrer"
              >
                Admin Dashboard ↗
              </a>
            )}
          </div>
        </main>

        {selectedImageIndex !== null && lightboxImages[selectedImageIndex] && (
          <div
            className="lightbox-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Project image viewer"
            onClick={closeLightbox}
          >
            <button
              type="button"
              className="lightbox-close"
              onClick={closeLightbox}
              aria-label="Close image viewer"
            >
              ×
            </button>

            <button
              type="button"
              className="lightbox-nav lightbox-prev"
              onClick={(event) => {
                event.stopPropagation();
                showPreviousImage();
              }}
              aria-label="Previous image"
            >
              ‹
            </button>

            <div className="lightbox-content" onClick={(event) => event.stopPropagation()}>
              <img
                src={lightboxImages[selectedImageIndex].src}
                alt={lightboxImages[selectedImageIndex].label}
              />
              <div className="lightbox-caption">
                <span>{lightboxImages[selectedImageIndex].label}</span>
                <span>
                  {String(selectedImageIndex + 1).padStart(2, "0")} / {String(lightboxImages.length).padStart(2, "0")}
                </span>
              </div>
            </div>

            <button
              type="button"
              className="lightbox-nav lightbox-next"
              onClick={(event) => {
                event.stopPropagation();
                showNextImage();
              }}
              aria-label="Next image"
            >
              ›
            </button>
          </div>
        )}

        <footer className="footer">
          <p>© 2026 NADA MOHAMAD. ALL RIGHTS RESERVED.</p>
          <button onClick={() => setSelectedProject(null)}>Back to all projects ↑</button>
        </footer>
      </div>
    );
  }

  return (
    <div className="portfolio">
      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="logo">NADA</a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
        </div>

        <a href="#contact" className="nav-contact">
          Let's Talk ↗
        </a>
      </nav>

      {/* HERO */}
      <main id="home" className="hero">
        <div className="hero-content">
          <div className="availability">
            <span className="status-dot"></span>
            OPEN TO INTERNSHIPS & OPPORTUNITIES
          </div>

          <p className="intro">HELLO, I'M NADA MOHAMAD</p>

          <h1>
            Turning ideas into
            <br />
            <span>digital experiences.</span>
          </h1>

          <p className="hero-role">
            Aspiring Full Stack Developer
          </p>

          <p className="hero-description">
            Computer Science Engineering student passionate
            about software development, problem-solving,
            and creating meaningful digital products.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Work ↗
            </a>

            <a href="#contact" className="secondary-btn">
              Get in Touch
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/NadaMohamad-24"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/nada-mohamad-3a069a276"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

            <a
              href="https://www.instagram.com/nada_web_studio?avpt=MTE4eXN6a3R6bG5nZw=="
              target="_blank"
              rel="noreferrer"
            >
              Instagram ↗
            </a>
          </div>
        </div>

        <div className="hero-image-area">
          <div className="hero-image-frame">
            <img
              src="/images/nada-profile.png"
              alt="Nada Mohamad"
              className="profile-image"
            />
          </div>

          <div className="image-caption">
            <span>COMPUTER SCIENCE ENGINEER</span>
            <span>01 / 01</span>
          </div>
        </div>

        <a href="#about" className="scroll-indicator">
          ↓ SCROLL TO EXPLORE
        </a>
      </main>

      {/* ABOUT */}
      <section id="about" className="section about-section">
        <p className="section-label">01 — ABOUT ME</p>

        <h2>A little about <span>me.</span></h2>

        <div className="about-grid">
          <p className="about-text">
            I'm Nada, a Computer Science Engineering student
            at Chandigarh University, India. I'm interested
            in software development, web technologies, and
            building practical digital solutions.

            I enjoy learning new technologies and turning
            ideas into working projects.
          </p>

          <div className="about-details">
            <div className="detail-item">
              <span>LOCATION</span>
              <strong>India</strong>
            </div>

            <div className="detail-item">
              <span>UNIVERSITY</span>
              <strong>Chandigarh University</strong>
            </div>

            <div className="detail-item">
              <span>GRADUATION</span>
              <strong>June 2027</strong>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section skills-section">
        <p className="section-label">02 — TECHNICAL SKILLS</p>

        <h2>My technical <span>toolkit.</span></h2>

        <p className="section-description">
          A growing set of technologies I've explored through academic
          coursework, training and hands-on projects.
        </p>

        
        <div className="skills-grid">
          {skills.map((skill) => (
            <article className="skill-card" key={skill.number}>
              <div className="skill-card-top">
                <span className="skill-number">{skill.number}</span>
                <span className="skill-mark" aria-hidden="true">
                  {skill.number}
                </span>
              </div>

              <h3>{skill.title}</h3>
              <p className="skill-description">{skill.description}</p>

              <div className="skill-tags">
                {skill.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <p className="skills-footnote">
          Always learning. Always building.
        </p>
        </section> 

      {/* PROJECTS */}
      <section id="projects" className="section projects-section">
        <p className="section-label">03 — SELECTED WORK</p>

        <h2>Things I've <span>built.</span></h2>

        <p className="section-description">
          A selection of projects showcasing my technical
          skills, creativity and development journey.
        </p>

        <div className="projects-showcase-grid">
          {projects.map((project) => (
            <article className="project-card project-showcase-card" key={project.number}>
              <div className="project-showcase-image-wrap">
                <button
                  type="button"
                  className="project-showcase-image-button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Open ${project.name} project case study`}
                >
                  <img
                    src={project.image}
                    alt={`${project.name} project preview`}
                    loading="lazy"
                  />
                  <span className="project-image-overlay">EXPLORE PROJECT <span>↗</span></span>
                </button>
                <span className="project-image-index">{project.number} / 02</span>
              </div>

              <div className="project-showcase-copy">
                <div className="project-topline">
                  <span>{project.type || "FEATURED PROJECT"}</span>
                  <span>{project.category}</span>
                </div>

                <h3 className="project-title">{project.name}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-tags">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-actions">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      className="primary-btn"
                    >
                      Visit Live Website ↗
                    </a>
                  )}

                  <button
                    type="button"
                    className="secondary-btn project-details-button"
                    onClick={() => setSelectedProject(project)}
                  >
                    Explore Case Study ↗
                  </button>

                  <a
                    href={project.githubUrl}
                    className="secondary-btn"
                    target="_blank"
                    rel="noreferrer"
                  >
                    View Source Code ↗
                  </a>

                  {project.adminUrl && (
                    <a
                      href={project.adminUrl}
                      className="secondary-btn"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Admin Dashboard ↗
                    </a>
                  )}
                </div>
                <p className="project-showcase-note">
                  {project.liveUrl
                    ? "Live website available · Full-stack project · GitHub source code"
                    : "Visual case study with screenshots"}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="section education-section">
        <p className="section-label">04 — EDUCATION</p>

        <h2>My academic <span>journey.</span></h2>

        <div className="education-card">
          <span className="education-date">
            2023 — 2027
          </span>

          <div>
            <h3>Bachelor of Engineering</h3>
            <p>Computer Science Engineering</p>
            <p>Chandigarh University, India</p>

            <span className="graduation">
              Expected Graduation: June 2027
            </span>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section contact-section">
        <p className="section-label">05 — GET IN TOUCH</p>

        <h2>Let's create something <span>great.</span></h2>

        <p className="contact-description">
          I'm interested in connecting with companies,
          developers and teams working on exciting
          technology projects.
        </p>

        <div className="contact-links">
          <a
            href="https://wa.me/916239474841"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp ↗
          </a>

          <a
            href="https://www.linkedin.com/in/nada-mohamad-3a069a276"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>

          <a
            href="https://github.com/NadaMohamad-24"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.instagram.com/nada_web_studio?avpt=MTE4eXN6a3R6bG5nZw=="
            target="_blank"
            rel="noreferrer"
            className="instagram-contact"
          >
            NADA Web Studio — Instagram ↗
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 NADA MOHAMAD. ALL RIGHTS RESERVED.</p>
        <p>DESIGNED & DEVELOPED WITH CARE.</p>
      </footer>
    </div>
  );
}

export default App;
