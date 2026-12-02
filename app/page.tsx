
import Link from "next/link";
import { labs } from "@/data/labs";

export default function Home() {
  return (
    <main>
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <Link href="/" className="logo">
            <span className="logo-icon">IS</span>
            <span>Information Security Lab</span>
          </Link>

          <div className="nav-links">
            <Link href="/">Home</Link>
            <a href="#experiments">Experiments</a>
            <a href="#about">About</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-label">
            KATHMANDU UNIVERSITY · CS 30
          </span>

          <h1>
            Information Security
            <span> Laboratory Work</span>
          </h1>

          <p>
            Welcome to my laboratory website.
            Explore practical experiments, written
            reports and interactive
            demonstrations in one place.
          </p>

          <div className="student-details" aria-label="Student and university details">
            <span> Bipin Gosai</span>
            <span> CS 30</span>
            <span>Kathmandu University</span>
          </div>

          <a href="#experiments" className="primary-btn">
            Explore Experiments →
          </a>
        </div>
      </section>

      {/* Experiments */}
      <section id="experiments" className="experiments">
        <div className="section-header">
          <div>
            <span className="section-label">
              PRACTICAL WORK
            </span>
            <h2>My Experiments</h2>
            <p>
              Select an experiment to view its
              complete laboratory report.
            </p>
          </div>

          <span className="count">
            {labs.length} Experiments
          </span>
        </div>

        <div className="lab-grid">
          {labs.map((lab) => (
            <article className="lab-card" key={lab.id}>
              <div className="card-top">
                <span className="lab-number">
                  LAB {String(lab.id).padStart(2, "0")}
                </span>
              </div>

          

              <h3>{lab.title}</h3>

              <p className="description">
                {lab.description}
              </p>

              <Link
                href={`/labs/${lab.slug}`}
                className="card-link"
              >
                View Experiment →
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="about">
        <div>
          <span className="section-label">ABOUT</span>
          <h2>About This Website</h2>
          <p>
            This website is created to organize and
            present my Information Security laboratory
            experiments. It provides easy access to
            practical reports, program codes and
            demonstrations for learning and reference.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>
          Information Security · Bipin Gosai · CS 30
        </p>
        <p>Kathmandu University</p>
      </footer>
    </main>
  );
}
