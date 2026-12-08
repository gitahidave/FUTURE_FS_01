import { PROJECTS } from '../data/portfolioData';
import { usePortfolioCollection } from '../hooks/usePortfolioCollection';
import { useFadeUp } from '../hooks/useFadeUp';

function ProjectCard({ project }) {
  const { ref: fadeRef, className: fadeClassName } = useFadeUp();

  return (
    <div
      ref={fadeRef}
      className={`${fadeClassName} group bg-[#141414] border border-white/5 rounded-2xl overflow-hidden hover:border-accent-dark/50 transition-all duration-500`}
    >
      <img
        src={project.image}
        alt={project.title}
        className="w-full aspect-4/3 object-cover opacity-80 group-hover:opacity-100 transition"
      />
      <div className="p-8">
        <h3 className="font-serif-display text-2xl mb-2">{project.title}</h3>
        <p className="text-[11px] uppercase tracking-widest text-gray-500">
          {Array.isArray(project.tags) ? project.tags.join(' • ') : project.tags}
        </p>
      </div>
    </div>
  );
}

export default function Projects() {
  const { ref: titleFadeRef, className: titleFadeClassName } = useFadeUp();
  const projects = usePortfolioCollection('projects', PROJECTS);

  return (
    <section id="projects" className="py-32 px-8 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 text-accent-dark text-[10px] uppercase tracking-[0.3em] mb-4">
          PORTFOLIO <span className="h-px w-10 bg-accent-dark/40" />
        </div>
        <h2 ref={titleFadeRef} className={`font-bebas text-6xl mb-16 ${titleFadeClassName}`}>
          RECENT PROJECTS
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project._id || project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}