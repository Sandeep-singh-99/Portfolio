import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";

const socials = [
  { label: "GitHub", href: "https://github.com/Sandeep-singh-99" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sandeep-singh-7a0219320" },
  { label: "Email", href: "mailto:sandeep.necoder@gmail.com" },
  { label: "X", href: "https://x.com/SinghNecoder" },
];

export default function Footer() {
  return (
    <footer className="w-full mt-12">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6 lg:px-8 pb-12">
        <div className="border-t border-neutral-200 dark:border-neutral-800 pt-12">
          {/* Top CTA */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
                Interested in working together?
              </h2>
              <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
                Open to Full-Stack, Backend, and AI Engineering roles.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex w-fit items-center gap-1.5 rounded-full bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800 dark:bg-white dark:text-neutral-950 dark:hover:bg-neutral-200"
            >
              Get in touch
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Bottom bar */}
          <div className="mt-10 flex flex-col gap-4 border-t border-neutral-200 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between dark:border-neutral-800 dark:text-neutral-400">
            <p>© {new Date().getFullYear()} Sandeep Singh</p>
            <nav aria-label="Footer links" className="flex flex-wrap items-center gap-4">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="transition hover:text-neutral-900 dark:hover:text-neutral-100"
                >
                  {s.label}
                </a>
              ))}
              <a
                href="#top"
                aria-label="Back to top"
                className="inline-flex items-center gap-1 transition hover:text-neutral-900 dark:hover:text-neutral-100"
              >
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                Top
              </a>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
