
import { ArrowUpRight, Terminal } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#top", number: "01" },
  { label: "Projects", href: "#projects", number: "02" },
  { label: "Skills", href: "#skills", number: "03" },
  { label: "About", href: "#about", number: "04" },
  { label: "Contact", href: "#contact", number: "05" },
];

function Navbar() {
  return (
    <nav className="mb-16 w-full">

      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

        {/* Brand */}
        <a
          href="#top"
          className="group flex items-center gap-3 w-fit"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-700 bg-[#141418] text-lime-400 group-hover:border-lime-400/50 transition-colors">
            <Terminal size={17} />
          </div>

          <div>
            <p className="text-sm font-semibold tracking-tight text-zinc-100">
              Masood Ahmad<span className="text-lime-400">.</span>
            </p>
            <p className="text-[9px] font-mono tracking-[0.16em] text-zinc-500 mt-0.5">
              BACKEND ENGINEER
            </p>
          </div>
        </a>

        {/* System status */}
        <div className="hidden lg:flex items-center gap-2 text-[10px] font-mono text-zinc-500">
          <span className="h-1.5 w-1.5 rounded-full bg-lime-400" />
          PORTFOLIO SYSTEM / ONLINE
        </div>

      </div>

      {/* Navigation */}
      <div className="mt-7 flex flex-wrap items-center gap-x-1 gap-y-2 border-y border-zinc-800 py-3">

        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="group flex items-center gap-2 rounded-md px-3 py-2 text-xs font-mono text-zinc-500 transition-all hover:bg-zinc-900 hover:text-lime-400"
          >
            <span className="text-[9px] text-zinc-700 group-hover:text-lime-400/60">
              {link.number}
            </span>

            {link.label}

            {link.label === "Contact" && (
              <ArrowUpRight
                size={12}
                className="opacity-50 group-hover:opacity-100"
              />
            )}
          </a>
        ))}

      </div>

    </nav>
  );
}

export default Navbar;
