
import {
  ArrowUpRight,
  Mail,
  Terminal,
  Send,
} from "lucide-react";

function Contact() {
  return (
    <section id="contact" className="mt-28 w-full">

      {/* Section heading */}
      <div className="mb-10">

        <div className="flex items-center gap-3 mb-5">
          <span className="h-px w-8 bg-lime-400" />

          <span className="text-[10px] font-mono tracking-[0.2em] text-lime-400">
            ESTABLISH CONNECTION / 007
          </span>

        </div>

        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-100">
          Let's Build
          <span className="text-zinc-500"> Something.</span>
        </h2>

        <p className="mt-3 max-w-lg text-sm leading-7 text-zinc-400">
          Open to discussing backend development opportunities,
          collaborating on interesting ideas, and building
          meaningful software.
        </p>

      </div>

      {/* Contact panel */}
      <div className="relative overflow-hidden rounded-xl border border-zinc-800 bg-[#101014] p-5 sm:p-8">

        <div className="absolute right-0 top-0 h-40 w-40 bg-lime-400/[0.04] blur-3xl pointer-events-none" />

        <div className="relative">

          {/* Connection status */}
          <div className="flex items-center gap-2 mb-8">

            <span className="h-2 w-2 rounded-full bg-lime-400" />

            <span className="text-[10px] font-mono tracking-widest text-zinc-500">
              CONNECTION CHANNEL AVAILABLE
            </span>

          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">

            <div>

              <div className="flex items-center gap-2 mb-3">
                <Terminal size={15} className="text-lime-400" />

                <span className="text-[10px] font-mono text-zinc-500">
                  DIRECT COMMUNICATION
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-medium text-zinc-100">
                Have a project or opportunity?
              </h3>

              <p className="mt-2 text-xs leading-6 text-zinc-500">
                Reach out through email. I'd be happy to connect.
              </p>

            </div>

            <a
              href="mailto:masoodahmad2105@gmail.com"
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-md bg-lime-400 px-5 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-lime-300"
            >
              <Mail size={16} />

              Get In Touch

              <ArrowUpRight size={16} />

            </a>

          </div>

          {/* Email address */}
          <div className="mt-8 border-t border-zinc-800 pt-5 flex flex-wrap items-center justify-between gap-3">

            <div className="flex items-center gap-2 text-xs text-zinc-400">
              <Send size={13} className="text-lime-400" />

              masoodahmad2105@gmail.com
            </div>

            <span className="text-[9px] font-mono tracking-wider text-zinc-600">
              CONTACT_ENDPOINT / EMAIL
            </span>

          </div>

        </div>

      </div>

      {/* Footer */}
      <footer className="mt-12 border-t border-zinc-800 pt-5 pb-8 flex flex-col sm:flex-row items-center justify-between gap-3">

        <p className="text-xs text-zinc-500">
          Designed & built by{" "}
          <span className="text-zinc-300">Masood Ahmad</span>.
        </p>

        <p className="text-[10px] font-mono tracking-wider text-zinc-600">
          © {new Date().getFullYear()} / ALL SYSTEMS BUILT WITH PURPOSE
        </p>

      </footer>

    </section>
  );
}

export default Contact;
