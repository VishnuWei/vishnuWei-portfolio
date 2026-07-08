export default function ContactSection() {
  return (
    <section id="contact" className="py-5 text-center">
      <div className="container-lg">
        <h2 className="mb-4 fw-bold">Get In Touch</h2>
        <p className="lead mb-4">Let&apos;s discuss your next project or opportunity</p>
        <a href="mailto:vishnu29variyamkandy@gmail.com" className="btn btn-light btn-lg me-3">
          Send Email
        </a>
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline-light btn-lg me-3"
        >
          Connect on LinkedIn
        </a>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-outline-light btn-lg"
        >
          View GitHub
        </a>
      </div>
    </section>
  );
}
