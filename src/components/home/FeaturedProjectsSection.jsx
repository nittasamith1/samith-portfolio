import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import ProjectCard from '../common/ProjectCard';
import { featuredProjects } from '../../data/projects';
import './FeaturedProjectsSection.css';

export default function FeaturedProjectsSection() {
  const featured = featuredProjects.filter((p) => p.featured).slice(0, 4);

  return (
    <section className="section" id="featured-projects">
      <SectionHeader
        tag="Selected Engineering Works"
        title="Featured"
        highlight="Projects"
        subtitle="A preview of production-ready systems designed to solve concrete engineering and intelligence problems."
      />

      <div className="grid-2">
        {featured.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      <div className="featured-projects-cta">
        <Link to="/projects" className="btn-primary">
          <span>View All 15+ Projects & Repos</span>
          <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
