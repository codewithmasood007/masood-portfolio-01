
import {
  ArrowUpRight,
  Layers3,
  Workflow,
  Terminal,
} from "lucide-react";

function ProjectCard({ project }) {
  return (
    <article className="group relative overflow-hidden rounded-xl border border-zinc-800 bg-[#101014] transition-all duration-300 hover:border-lime-400/40">

      {/* Subtle background detail */}
      <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 bg-lime-400/[0.025] blur-3xl transition-all group-hover:bg-lime-400/[0.06]" />

      <div className="relative p-5 sm:p-7">

        {/* Project header */}
        <div className="flex items-start justify-between gap-4">

          <div className="flex items-center gap-3">

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-[#17171C] text-lime-400">
              <Layers3 size={19} />
            </div>

            <div>
              <p className="text-[10px] font-mono tracking-[0.15em] text-lime-400">
                PROJECT / SYSTEM
              </p>

              <p className="mt-1 text-xs text-zinc-500">
                {project.subtitle}
              </p>
            </div>

          </div>

          <span className="hidden sm:block text-[10px] font-mono text-zinc-600">
            ENGINEERING
          </span>

        </div>

        {/* Project identity */}
        <div className="mt-7">

          <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-100 group-hover:text-lime-50 transition-colors">
            {project.name}
          </h3>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-400">
            {project.description}
          </p>

        </div>

        {/* Engineering capabilities */}
        <div className="mt-7">

          <div className="flex items-center gap-2 mb-4">
            <Workflow size={15} className="text-lime-400" />

            <span className="text-[10px] font-mono tracking-[0.15em] text-zinc-400">
              ENGINEERING CAPABILITIES
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">

            {project.features.map((feature, index) => (
              <div
                key={feature}
                className="flex items-start gap-3 rounded-lg border border-zinc-800/80 bg-[#141419] p-3 transition-colors hover:border-zinc-700"
              >

                <span className="mt-0.5 text-[10px] font-mono text-lime-400/70">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <p className="text-xs leading-5 text-zinc-400">
                  {feature}
                </p>

              </div>
            ))}

          </div>

        </div>

        {/* Technology stack */}
        <div className="mt-7 border-t border-zinc-800 pt-5">

          <div className="flex items-center gap-2 mb-4">
            <Terminal size={14} className="text-lime-400" />

            <span className="text-[10px] font-mono tracking-[0.15em] text-zinc-400">
              TECHNOLOGY STACK
            </span>
          </div>

          <div className="flex flex-wrap gap-2">

            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-md border border-zinc-800 bg-[#151519] px-3 py-1.5 text-[11px] font-mono text-zinc-400 transition-colors hover:border-lime-400/40 hover:text-lime-400"
              >
                {technology}
              </span>
            ))}

          </div>

        </div>

        {/* Project action */}
        {project.liveUrl && (
          <div className="mt-7 flex items-center justify-between border-t border-zinc-800 pt-5">

            <span className="text-[10px] font-mono text-zinc-600">
              END_OF_PROJECT_DATA
            </span>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link inline-flex items-center gap-2 rounded-md bg-lime-400 px-4 py-2.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-lime-300"
            >
              Explore Live System

              <ArrowUpRight
                size={15}
                className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
              />
            </a>

          </div>
        )}

      </div>

    </article>
  );
}

export default ProjectCard;
