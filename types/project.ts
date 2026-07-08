export interface ProjectLinks {
  appStore: string;
  playStore: string;
  github: string;
}

export interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  images: string[];
  technologies: string[];
  achievements: string[];
  links: ProjectLinks;
}
