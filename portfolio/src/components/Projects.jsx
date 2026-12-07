import { PROJECTS } from '../data/portfolioData';
import { useFadeUp } from '../hooks/useFadeUp';

function ProjectCard({ project }) {
  const fade = useFadeUp();

  return (
    <div
      ref={fade.ref}
      className={`${fade.className} group bg-[#141414] border border-white/5 rounded-2xl overflow-hidden hover:border-accent-dark/50 transition-all duration-500`}
    >
      <img
        src={project.image}
        alt={project.title}
        className="w-full aspect-[4/3] object-cover opacity-80 group-hover:opacity-100 transition"
      />
      <div className="p-8">
        <h3 className="font-serif-display text-2xl mb-2">{project.title}</h3>
        <p className="text-[11px] uppercase tracking-widest text-gray-500">
          {project.tags}
        </p>
      </div>
    </div>
  );
}

export default function Projects() {
  const titleFade = useFadeUp();

  return (
    <section id="projects" className="py-32 px-8 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 text-accent-dark text-[10px] uppercase tracking-[0.3em] mb-4">
          PORTFOLIO <span className="h-[1px] w-10 bg-accent-dark/40" />
        </div>
        <h2 ref={titleFade.ref} className={`font-bebas text-6xl mb-16 ${titleFade.className}`}>
          RECENT PROJECTS
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}