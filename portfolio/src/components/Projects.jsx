
import { projects } from "../data/Projects";
import ProjectCard from "./ProjectCard";
import { Layers3, ArrowDownRight } from "lucide-react";

function Projects() {
  return (
    <section id="projects" className="mt-28 w-full">

      {/* Section heading */}
      <div className="mb-10">

        <div className="flex items-center gap-3 mb-5">
          <span className="h-px w-8 bg-lime-400" />
          <span className="text-[10px] font-mono tracking-[0.2em] text-lime-400">
            PROJECT_REGISTRY / 002
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5">

          <div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-100">
              Systems I've
              <span className="text-zinc-500"> Built.</span>
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-7 text-zinc-400">
              From backend architecture to intelligent applications.
              A collection of systems built to solve practical problems.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
            <Layers3 size={15} className="text-lime-400" />
            <span>{String(projects.length).padStart(2, "0")} PROJECTS</span>
            <ArrowDownRight size={14} />
          </div>

        </div>

      </div>

      {/* Project collection */}
      <div className="grid grid-cols-1 gap-6">

        {projects.map((project, index) => (
          <div key={project.id} className="relative">

            <div className="absolute -left-3 top-6 hidden sm:block text-[10px] font-mono text-zinc-700">
              {String(index + 1).padStart(2, "0")}
            </div>

            <ProjectCard project={project} />

          </div>
        ))}

      </div>

      {/* Bottom identifier */}
      <div className="mt-8 border-t border-zinc-800 pt-4 flex items-center justify-between">
        <span className="text-[10px] font-mono text-zinc-600 tracking-wider">
          END_OF_PROJECT_REGISTRY
        </span>

        <span className="text-[10px] font-mono text-lime-400">
          {projects.length} SYSTEMS REGISTERED
        </span>
      </div>

    </section>
  );
}

export default Projects;
