const stats = [
  { value: "10+", label: "Production Apps" },
  { value: "3+", label: "Years Experience" },
  { value: "40%", label: "Crash Reduction" },
  { value: "80%+", label: "Test Coverage" },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-5 bg-light">
      <div className="container-lg">
        <h2 className="text-center mb-5 fw-bold">About Me</h2>
        <div className="row align-items-center g-5">
          <div className="col-lg-4 text-center">
            <div className="about-photo-stack">
              <img
                src="/images/profile/headshot.webp"
                alt="Vishnu Variyamkandy"
                className="about-photo-main"
              />
              <img
                src="/images/profile/candid.jpg"
                alt="Vishnu Variyamkandy in the field"
                className="about-photo-accent"
              />
            </div>
          </div>
          <div className="col-lg-8">
            <p className="lead">
              I&apos;m a Senior Flutter Developer with <strong>4+ years of hands-on experience</strong>{" "}
              shipping 10+ production applications to Google Play Store and Apple App Store.
            </p>
            <p>
              Specialized in{" "}
              <strong>
                Clean Architecture, MVVM patterns, Firebase integration, and test-driven development
              </strong>
              . I build scalable, maintainable applications that users love.
            </p>
            <div className="mt-4 mb-5">
              <a
                href="/Vishnu_Variyamkandy_Flutter_Developer_Resume.pdf"
                download
                className="btn btn-primary"
              >
                Download Resume
              </a>
            </div>
            <div className="row g-4">
              {stats.map((stat) => (
                <div className="col-6 col-md-3" key={stat.label}>
                  <div className="stat-card p-4 text-center bg-white rounded shadow-sm">
                    <h3 className="text-primary fw-bold">{stat.value}</h3>
                    <p className="text-muted">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
