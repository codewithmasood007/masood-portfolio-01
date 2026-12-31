
import {
  ArrowUpRight,
  ArrowDown,
  Server,
  Database,
  Workflow,
  ShieldCheck,
  Terminal,
} from "lucide-react";

function Profile() {
  const pipeline = [
    {
      number: "01",
      title: "HTTP REQUEST",
      detail: "Incoming client request",
      icon: Terminal,
    },
    {
      number: "02",
      title: "API LAYER",
      detail: "Routing & validation",
      icon: Server,
    },
    {
      number: "03",
      title: "PROCESSING",
      detail: "Business logic & execution",
      icon: Workflow,
    },
    {
      number: "04",
      title: "DATA LAYER",
      detail: "Database operations",
      icon: Database,
    },
  ];

  return (
    <section className="w-full pt-16 sm:pt-24 pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 lg:gap-16 items-center">

        {/* Introduction */}
        <div className="flex flex-col items-start">

          <div className="flex items-center gap-3 mb-8">
            <span className="h-px w-8 bg-lime-400" />
            <span className="text-xs font-mono tracking-[0.2em] text-lime-400">
              BACKEND ENGINEERING / 001
            </span>
          </div>

          <p className="text-zinc-400 text-sm mb-3 font-mono">
            Hello, I'm
          </p>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05] text-zinc-100">
            Masood
            <br />
            <span className="text-zinc-500">Ahmad.</span>
          </h1>

          <h2 className="mt-7 text-lg sm:text-xl text-zinc-300 font-medium">
            Backend Developer
            <span className="text-lime-400"> & System Thinker.</span>
          </h2>

          <p className="mt-5 max-w-xl text-sm sm:text-base leading-8 text-zinc-400">
            I build the systems behind applications — designing
            APIs, structuring databases, engineering backend
            workflows, and integrating AI into practical software.
            I care about what happens behind every request.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">

            <a
              href="#projects"
              className="group inline-flex items-center gap-3 bg-lime-400 text-zinc-950 px-5 py-3 text-sm font-semibold rounded-md hover:bg-lime-300 transition-colors"
            >
              Explore My Work
              <ArrowUpRight
                size={17}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </a>

            <a
              href="#about"
              className="inline-flex items-center gap-2 border border-zinc-700 text-zinc-300 px-5 py-3 text-sm rounded-md hover:border-lime-400 hover:text-lime-400 transition-colors"
            >
              About Me
              <ArrowUpRight size={16} />
            </a>

          </div>

        </div>

        {/* Backend processing visualization */}
        <div className="relative">

          <div className="absolute -inset-5 bg-lime-400/[0.03] blur-3xl rounded-full pointer-events-none" />

          <div className="relative border border-zinc-800 bg-[#101014] rounded-xl overflow-hidden">

            {/* Panel header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-zinc-800">

              <div className="flex items-center gap-2">
                <Terminal size={15} className="text-lime-400" />
                <span className="text-xs font-mono text-zinc-300">
                  request.pipeline
                </span>
              </div>

              <span className="text-[10px] font-mono text-zinc-500">
                SYSTEM OVERVIEW
              </span>

            </div>

            {/* Panel content */}
            <div className="p-5 sm:p-6">

              <div className="mb-6">
                <p className="text-[10px] font-mono tracking-widest text-zinc-500 mb-2">
                  EXECUTION FLOW
                </p>
                <h3 className="text-xl font-medium text-zinc-100">
                  Inside the Backend
                </h3>
                <p className="text-xs text-zinc-500 mt-2 leading-5">
                  A simplified view of how I approach backend systems.
                </p>
              </div>

              <div className="space-y-1">

                {pipeline.map((step, index) => {
                  const Icon = step.icon;

                  return (
                    <div key={step.number}>

                      <div className="group flex items-center gap-4 border border-zinc-800 bg-[#151519] rounded-lg p-4 hover:border-lime-400/40 transition-colors">

                        <span className="text-xs font-mono text-zinc-600">
                          {step.number}
                        </span>

                        <div className="h-9 w-9 shrink-0 flex items-center justify-center rounded-md bg-lime-400/10 text-lime-400">
                          <Icon size={17} />
                        </div>

                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-mono tracking-wider text-zinc-200">
                            {step.title}
                          </p>
                          <p className="text-xs text-zinc-500 mt-1">
                            {step.detail}
                          </p>
                        </div>

                        <div className="h-2 w-2 rounded-full bg-lime-400/70" />

                      </div>

                      {index !== pipeline.length - 1 && (
                        <div className="flex items-center pl-[4.6rem] h-7">
                          <div className="h-full w-px bg-zinc-700" />
                          <ArrowDown
                            size={12}
                            className="text-lime-400 -ml-[6px] mt-3"
                          />
                        </div>
                      )}

                    </div>
                  );
                })}

              </div>

              {/* Footer */}
              <div className="mt-6 pt-5 border-t border-zinc-800 grid grid-cols-2 gap-4">

                <div>
                  <p className="text-[10px] font-mono text-zinc-500 mb-2">
                    PRIMARY FOCUS
                  </p>
                  <p className="text-xs text-zinc-300">
                    API Architecture
                  </p>
                </div>

                <div>
                  <p className="text-[10px] font-mono text-zinc-500 mb-2">
                    ENGINEERING
                  </p>
                  <p className="text-xs text-zinc-300">
                    Backend Systems
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* Technical label */}
          <div className="flex justify-between mt-4 text-[10px] font-mono text-zinc-600 tracking-wider">
            <span>ARCHITECTURE / OVERVIEW</span>
            <span>MASOOD.AHMAD</span>
          </div>

        </div>

      </div>

      {/* Technology identity strip */}
      <div className="mt-20 border-y border-zinc-800 py-5">

        <div className="flex flex-wrap items-center justify-between gap-5">

          <span className="text-[10px] font-mono tracking-widest text-zinc-500">
            WORKING WITH
          </span>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-mono text-zinc-400">
            <span>NODE.JS</span>
            <span className="text-lime-400">/</span>
            <span>EXPRESS</span>
            <span className="text-lime-400">/</span>
            <span>MONGODB</span>
            <span className="text-lime-400">/</span>
            <span>REDIS</span>
            <span className="text-lime-400">/</span>
            <span>AI SYSTEMS</span>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Profile;
