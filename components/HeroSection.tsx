import { ChevronRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="hero-section py-5"
      style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)", color: "white" }}
    >
      <div className="container-lg py-5">
        <div className="row align-items-center">
          <div className="col-lg-7 text-center text-lg-start">
            <h1 className="display-4 fw-bold mb-3">Vishnu Variyamkandy</h1>
            <p className="lead mb-4">Senior Flutter Developer | Mobile App Expert</p>
            <p className="text-light mb-4">
              Building production-ready, scalable mobile applications with clean architecture and
              beautiful UI
            </p>
            <a href="#projects" className="btn btn-light btn-lg">
              View My Projects{" "}
              <ChevronRight className="ms-2" style={{ width: "20px", height: "20px" }} />
            </a>
          </div>
          <div className="col-lg-5 text-center mt-5 mt-lg-0">
            <img src="/images/profile/hero.webp" alt="Vishnu Variyamkandy" className="hero-photo" />
          </div>
        </div>
      </div>
    </section>
  );
}
