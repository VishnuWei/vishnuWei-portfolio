export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="py-4">
      <div className="container-lg d-flex flex-column flex-md-row justify-content-between align-items-center gap-3 text-center">
        <p className="mb-0">&copy; {year} Vishnu Variyamkandy. All rights reserved.</p>
        <ul className="nav">
          <li className="nav-item">
            <a className="nav-link px-2 text-white-50" href="#home">
              Home
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link px-2 text-white-50" href="#projects">
              Projects
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link px-2 text-white-50" href="#about">
              About
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link px-2 text-white-50" href="#contact">
              Contact
            </a>
          </li>
        </ul>
        <p className="mb-0 small">Built with Next.js &amp; Bootstrap</p>
      </div>
    </footer>
  );
}
