import { ArrowUp, Mail } from "lucide-react";
import { site } from "@/data/site";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

export function Footer() {
  return (
    <footer className="border-t border-border bg-[#05070D] pb-24 pt-10 sm:pb-20">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="font-display text-base font-bold tracking-tight text-ink">
            {site.name}
          </p>
          <p className="mt-1 font-tag text-xs font-medium text-muted">
            © {new Date().getFullYear()} · {site.institution} · Crafted with
            React, TypeScript &amp; Framer Motion
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={`mailto:${site.email}`}
            aria-label="Email Spoorthi"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-2 font-tag text-xs font-medium text-muted transition-colors hover:border-[#9D86F7] hover:text-ink"
          >
            <Mail size={13} />
            Email
          </a>

          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-2 font-tag text-xs font-medium text-muted transition-colors hover:border-[#9D86F7] hover:text-ink"
          >
            <GithubIcon className="h-3.5 w-3.5" />
            GitHub
          </a>

          <a
            href={site.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3.5 py-2 font-tag text-xs font-medium text-muted transition-colors hover:border-[#9D86F7] hover:text-ink"
          >
            <LinkedinIcon className="h-3.5 w-3.5" />
            LinkedIn
          </a>

          <a
            href="#top"
            aria-label="Back to top"
            title="Back to top"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-muted transition-colors hover:border-[#E6C68E] hover:text-[#E6C68E]"
          >
            <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
