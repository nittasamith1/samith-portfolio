import { ExternalLink, Code } from 'lucide-react';
import { GithubIcon } from './Icons';
import './ProjectCard.css';

export default function ProjectCard({ project }) {
  const { title, category, impact, description, tags, github, live } = project;

  return (
    <article className="project-card glass-card">
      <div className="project-card-header">
        <span className="project-category-badge">
          <Code size={13} />
          {category}
        </span>
        {live && (
          <span className="live-demo-pill">
            <span className="pulse-dot-sm"></span> Live App
          </span>
        )}
      </div>

      <h3 className="project-title">{title}</h3>

      {impact && <p className="project-impact">"{impact}"</p>}

      <p className="project-description">{description}</p>

      {tags && tags.length > 0 && (
        <div className="project-tags">
          {tags.map((tag, idx) => (
            <span key={idx} className="badge-pill">
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="project-links">
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost project-action-btn"
            aria-label={`View ${title} source on GitHub`}
          >
            <GithubIcon size={16} />
            <span>Source Code</span>
          </a>
        )}
        {live && (
          <a
            href={live}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary project-action-btn"
            aria-label={`Visit live demo of ${title}`}
          >
            <ExternalLink size={16} />
            <span>Live Demo</span>
          </a>
        )}
      </div>
    </article>
  );
}
