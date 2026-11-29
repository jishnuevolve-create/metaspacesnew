import { Link } from 'react-router-dom';
import { Picture } from './ui/Picture';
import { Tilt3D } from './ui/Tilt3D';
import { PROJECT_CATEGORIES, projectPath, type Project } from '../data/projects';

export function ProjectCard({ project, sizes, ratio = '4 / 3', index }: { project: Project; sizes: string; ratio?: string; index?: number }) {
  const cat = PROJECT_CATEGORIES.find((c) => c.id === project.category)?.label;
  return (
    <Link to={projectPath(project.slug)} className="group block" data-cursor="view">
      <Tilt3D>
      <div className="overflow-hidden">
        <div className="transition-transform duration-[1.2s] ease-studio group-hover:scale-[1.04]">
          <Picture image={project.image} alt={`${project.title} — home interior project by Metaspaces in ${project.location}`} sizes={sizes} ratio={ratio} />
        </div>
      </div>
      </Tilt3D>
      <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-line pb-4">
        <h3 className="font-display text-[24px] leading-tight transition-colors group-hover:text-accent-ink">{project.title}</h3>
        {index !== undefined && <span className="font-mono text-label text-muted">{String(index + 1).padStart(2, '0')}</span>}
      </div>
      <p className="mt-3 font-mono text-label uppercase text-muted">{cat} · {project.location}</p>
    </Link>
  );
}
