
import {
  Terminal,
  Code2,
  Workflow,
  ArrowUpRight,
} from "lucide-react";

function About() {
  return (
    <section id="about" className="mt-28 w-full">

      {/* Section heading */}
      <div className="mb-10">

        <div className="flex items-center gap-3 mb-5">
          <span className="h-px w-8 bg-lime-400" />

          <span className="text-[10px] font-mono tracking-[0.2em] text-lime-400">
            ENGINEERING MINDSET / 005
          </span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-100">
          Behind the
          <span className="text-zinc-500"> Code.</span>
        </h2>

        <p className="mt-3 text-sm text-zinc-400">
          A little about how I think, build and approach engineering.
        </p>

      </div>

      {/* About content */}
      <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr] gap-5">

        {/* Main story */}
        <div className="rounded-xl border border-zinc-800 bg-[#101014] p-5 sm:p-7">

          <div className="flex items-center gap-2 mb-7">
            <Terminal size={15} className="text-lime-400" />

            <span className="text-[10px] font-mono tracking-widest text-zinc-500">
              DEVELOPER_PROFILE.md
            </span>
          </div>

          <div className="space-y-5 text-sm leading-8 text-zinc-400">

            <p>
              I'm a Backend Developer passionate about building
              reliable and scalable applications. My primary focus
              is Node.js, Express.js, database design, and REST API
              development.
            </p>

            <p>
              I enjoy solving real-world problems through software
              engineering. I've worked on projects involving
              multi-tenant architectures, background job processing,
              AI-powered applications, and Retrieval-Augmented
              Generation (RAG).
            </p>

            <p>
              I'm continuously improving my problem-solving skills
              and exploring backend technologies to become a better
              software engineer.
            </p>

          </div>

          <div className="mt-8 border-t border-zinc-800 pt-5">

            <p className="text-[10px] font-mono tracking-widest text-zinc-600">
              CORE PHILOSOPHY
            </p>

            <p className="mt-3 text-base sm:text-lg font-medium text-zinc-200">
              Understand the problem. Design the system. Build with purpose.
              <span className="text-lime-400">.</span>
            </p>

          </div>

        </div>

        {/* Engineering mindset */}
        <div className="flex flex-col gap-4">

          <div className="flex-1 rounded-xl border border-zinc-800 bg-[#101014] p-5">

            <div className="flex items-center gap-3 mb-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-[#17171C] text-lime-400">
                <Code2 size={17} />
              </div>

              <span className="text-xs font-medium text-zinc-200">
                Problem Solving
              </span>
            </div>

            <p className="text-xs leading-6 text-zinc-400">
              Breaking complex problems into smaller,
              understandable and practical solutions.
            </p>

          </div>

          <div className="flex-1 rounded-xl border border-zinc-800 bg-[#101014] p-5">

            <div className="flex items-center gap-3 mb-5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-[#17171C] text-lime-400">
                <Workflow size={17} />
              </div>

              <span className="text-xs font-medium text-zinc-200">
                System Thinking
              </span>
            </div>

            <p className="text-xs leading-6 text-zinc-400">
              Understanding how APIs, databases and background
              processes work together as one system.
            </p>

          </div>

          <div className="rounded-xl border border-zinc-800 bg-[#101014] p-5">

            <p className="text-[10px] font-mono tracking-widest text-zinc-600">
              CURRENT DIRECTION
            </p>

            <p className="mt-3 text-sm font-medium text-zinc-200">
              Growing as a Software Engineer.
            </p>

            <div className="mt-4 flex items-center gap-2 text-xs text-lime-400">
              <span>Always learning</span>
              <ArrowUpRight size={14} />
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;
