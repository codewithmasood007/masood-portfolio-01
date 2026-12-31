
import {
  Code2,
  Terminal,
  ArrowUpRight,
  Trophy,
  Braces,
} from "lucide-react";

function Achievements() {
  return (
    <section id="achievements" className="mt-28 w-full">

      {/* Section heading */}
      <div className="mb-10">

        <div className="flex items-center gap-3 mb-5">
          <span className="h-px w-8 bg-lime-400" />

          <span className="text-[10px] font-mono tracking-[0.2em] text-lime-400">
            ENGINEERING MILESTONES / 004
          </span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-100">
          Beyond
          <span className="text-zinc-500"> Building.</span>
        </h2>

        <p className="mt-3 max-w-lg text-sm leading-7 text-zinc-400">
          Consistent problem solving and strengthening the
          fundamentals behind good software engineering.
        </p>

      </div>

      {/* Achievement card */}
      <article className="group relative overflow-hidden rounded-xl border border-zinc-800 bg-[#101014] transition-colors duration-300 hover:border-lime-400/40">

        <div className="absolute right-0 top-0 h-40 w-40 bg-lime-400/[0.03] blur-3xl pointer-events-none" />

        <div className="relative grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-8 p-5 sm:p-8">

          {/* Main information */}
          <div>

            <div className="flex items-center gap-3 mb-7">

              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-800 bg-[#17171C] text-lime-400">
                <Trophy size={18} />
              </div>

              <div>
                <p className="text-[10px] font-mono tracking-widest text-lime-400">
                  PROBLEM SOLVING
                </p>

                <p className="text-xs text-zinc-500 mt-1">
                  Algorithmic thinking & fundamentals
                </p>
              </div>

            </div>

            <h3 className="text-xl font-semibold text-zinc-100">
              Building Strong Engineering Foundations.
            </h3>

            <p className="mt-3 max-w-xl text-sm leading-7 text-zinc-400">
              Solved 150+ problems on LeetCode, strengthening
              problem-solving skills and understanding of
              data structures and algorithms.
            </p>

            <a
              href="https://leetcode.com/u/Masood-007/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-lime-400 hover:text-lime-300 transition-colors"
            >
              View LeetCode Profile

              <ArrowUpRight size={16} />
            </a>

          </div>

          {/* Achievement metric */}
          <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-4 border-t sm:border-t-0 sm:border-l border-zinc-800 pt-6 sm:pt-0 sm:pl-8">

            <div className="flex items-center gap-2 text-zinc-500">
              <Terminal size={14} />

              <span className="text-[10px] font-mono tracking-wider">
                SOLVED
              </span>
            </div>

            <div className="text-right">
              <p className="text-5xl sm:text-6xl font-semibold tracking-tighter text-lime-400">
                150<span className="text-2xl">+</span>
              </p>

              <p className="mt-2 text-[10px] font-mono text-zinc-500">
                LEETCODE PROBLEMS
              </p>
            </div>

            <div className="flex items-center gap-2 text-zinc-600">
              <Braces size={13} />

              <span className="text-[10px] font-mono">
                DSA / LOG
              </span>
            </div>

          </div>

        </div>

        {/* Bottom identifier */}
        <div className="relative flex items-center justify-between border-t border-zinc-800 px-5 sm:px-8 py-3">

          <span className="text-[9px] font-mono tracking-widest text-zinc-600">
            ENGINEERING_RECORD_001
          </span>

          <Code2 size={14} className="text-zinc-600" />

        </div>

      </article>

    </section>
  );
}

export default Achievements;
