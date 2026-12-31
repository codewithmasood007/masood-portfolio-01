
import {
  GraduationCap,
  CalendarDays,
  MapPin,
  BookOpen,
} from "lucide-react";

function Education() {
  return (
    <section id="education" className="mt-28 w-full">

      {/* Section heading */}
      <div className="mb-10">

        <div className="flex items-center gap-3 mb-5">
          <span className="h-px w-8 bg-lime-400" />

          <span className="text-[10px] font-mono tracking-[0.2em] text-lime-400">
            ACADEMIC RECORD / 006
          </span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-100">
          Academic
          <span className="text-zinc-500"> Background.</span>
        </h2>

        <p className="mt-3 text-sm text-zinc-400">
          The foundation behind my engineering journey.
        </p>

      </div>

      {/* Education record */}
      <article className="group relative overflow-hidden rounded-xl border border-zinc-800 bg-[#101014] p-5 sm:p-7 transition-colors hover:border-lime-400/40">

        <div className="absolute right-0 top-0 h-32 w-32 bg-lime-400/[0.025] blur-3xl" />

        <div className="relative">

          <div className="flex items-start justify-between gap-4">

            <div className="flex items-center gap-4">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-zinc-800 bg-[#17171C] text-lime-400">
                <GraduationCap size={22} />
              </div>

              <div>
                <p className="text-[10px] font-mono tracking-widest text-lime-400">
                  UNDERGRADUATE EDUCATION
                </p>

                <p className="mt-1 text-xs text-zinc-500">
                  Academic qualification
                </p>
              </div>

            </div>

            <span className="text-[10px] font-mono text-zinc-600">
              2027
            </span>

          </div>

          <div className="mt-8">

            <h3 className="text-xl sm:text-2xl font-semibold text-zinc-100">
              Bachelor of Technology
            </h3>

            <p className="mt-1 text-sm text-zinc-400">
              B.Tech
            </p>

            <div className="mt-5 flex flex-col gap-3">

              <div className="flex items-center gap-2 text-sm text-zinc-400">
                <MapPin size={15} className="text-lime-400" />
                KCC Institute of Technology and Management
              </div>

              <div className="flex items-center gap-2 text-sm text-zinc-400">
                <CalendarDays size={15} className="text-lime-400" />
                Final Year · Expected Graduation 2027
              </div>

            </div>

          </div>

          <div className="mt-7 border-t border-zinc-800 pt-5 flex items-center gap-2">
            <BookOpen size={15} className="text-lime-400" />

            <span className="text-[10px] font-mono tracking-wider text-zinc-500">
              CONTINUOUS LEARNING IN PROGRESS
            </span>
          </div>

        </div>

      </article>

    </section>
  );
}

export default Education;
