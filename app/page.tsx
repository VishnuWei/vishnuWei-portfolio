"use client";

import { useState } from "react";
import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProjectCard from "@/components/ProjectCard";
import ProjectModal from "@/components/ProjectModal";
import SkillsSection from "@/components/SkillsSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { projects } from "@/data/projects";
import { Project } from "@/types/project";

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="portfolio">
      <Navigation />
      <HeroSection />
      <AboutSection />

      <section id="projects" className="py-5">
        <div className="container-lg">
          <h2 className="text-center mb-5 fw-bold">Featured Projects</h2>
          <div className="row g-4">
            {projects.map((project) => (
              <div key={project.id} className="col-lg-4 col-md-6">
                <ProjectCard project={project} onClick={() => setSelectedProject(project)} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <SkillsSection />
      <ContactSection />
      <Footer />

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </div>
  );
}
