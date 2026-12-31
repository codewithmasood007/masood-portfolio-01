
import {
  Server,
  Database,
  ShieldCheck,
  BrainCircuit,
  Code2,
  Wrench,
  Cpu,
} from "lucide-react";

import { skills } from "../data/skills";

const categoryIcons = [
  Server,
  Database,
  ShieldCheck,
  BrainCircuit,
  Code2,
  Wrench,
];

function Skills() {
  return (
    <section id="skills" className="mt-28 w-full">

      {/* Section heading */}
      <div className="mb-10">

        <div className="flex items-center gap-3 mb-5">
          <span className="h-px w-8 bg-lime-400" />

          <span className="text-[10px] font-mono tracking-[0.2em] text-lime-400">
            INFRASTRUCTURE / 003
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">

          <div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-100">
              Technical
              <span className="text-zinc-500"> Stack.</span>
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-7 text-zinc-400">
              The technologies, frameworks and tools I work with
              to engineer reliable backend systems and intelligent applications.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
            <Cpu size={16} className="text-lime-400" />
            <span>
              {String(skills.length).padStart(2, "0")} MODULES
            </span>
          </div>

        </div>
      </div>

      {/* Infrastructure grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

        {skills.map((skill, index) => {

          const Icon = categoryIcons[index] || Cpu;

          return (
            <article
              key={skill.category}
              className="group relative overflow-hidden rounded-xl border border-zinc-800 bg-[#101014] p-5 sm:p-6 transition-all duration-300 hover:border-lime-400/40"
            >

              {/* Subtle corner detail */}
              <div className="absolute right-0 top-0 h-24 w-24 bg-lime-400/[0.02] blur-2xl transition-colors group-hover:bg-lime-400/[0.07]" />

              <div className="relative">

                {/* Category header */}
                <div className="flex items-start justify-between gap-3">

                  <div className="flex items-center gap-3">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-[#17171C] text-lime-400 group-hover:border-lime-400/30 transition-colors">
                      <Icon size={18} />
                    </div>

                    <div>
                      <p className="text-[9px] font-mono tracking-[0.15em] text-zinc-600">
                        MODULE / {String(index + 1).padStart(2, "0")}
                      </p>

                      <h3 className="mt-1 text-sm font-medium text-zinc-200">
                        {skill.category}
                      </h3>
                    </div>

                  </div>

                  <span className="text-[10px] font-mono text-zinc-600">
                    {String(skill.items.length).padStart(2, "0")}
                  </span>

                </div>

                {/* Technology components */}
                <div className="mt-7 border-t border-zinc-800 pt-5">

                  <p className="mb-3 text-[9px] font-mono tracking-widest text-zinc-600">
                    REGISTERED COMPONENTS
                  </p>

                  <div className="flex flex-wrap gap-2">

                    {skill.items.map((item, itemIndex) => (
                      <div
                        key={item}
                        className="group/item flex items-center gap-2 rounded-md border border-zinc-800 bg-[#151519] px-3 py-2 transition-all hover:border-lime-400/40 hover:bg-lime-400/[0.04]"
                      >

                        <span className="h-1.5 w-1.5 rounded-full bg-zinc-600 group-hover/item:bg-lime-400 transition-colors" />

                        <span className="text-xs font-mono text-zinc-400 group-hover/item:text-zinc-200 transition-colors">
                          {item}
                        </span>

                      </div>
                    ))}

                  </div>

                </div>

              </div>

            </article>
          );
        })}

      </div>

      {/* Section footer */}
      <div className="mt-6 flex items-center justify-between border-t border-zinc-800 pt-4">

        <span className="text-[10px] font-mono tracking-wider text-zinc-600">
          INFRASTRUCTURE_COMPONENTS
        </span>

        <span className="text-[10px] font-mono text-lime-400">
          {skills.reduce((total, skill) => total + skill.items.length, 0)} COMPONENTS
        </span>

      </div>

    </section>
  );
}

export default Skills;
