import { BrandMark } from "@/components/brand-mark";
import { Container } from "@/components/container";
import { SectionLabel } from "@/components/section-label";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Container className="flex min-h-screen flex-col py-8 sm:py-10">
        <header className="flex items-center justify-between border-b border-border pb-5">
          <BrandMark />
          <p className="font-mono text-label text-secondary">Personal portfolio</p>
        </header>

        <section
          aria-labelledby="intro-title"
          className="grid flex-1 items-center gap-12 py-section lg:grid-cols-[minmax(0,1.4fr)_minmax(18rem,1fr)] lg:gap-x-16 lg:py-section-lg xl:gap-x-20"
        >
          <div>
            <SectionLabel>Professional portfolio</SectionLabel>
            <h1
              className="mt-7 max-w-3xl text-display font-semibold text-foreground sm:text-display-large"
              id="intro-title"
            >
              Yash Mishra
            </h1>
            <p className="mt-5 text-page-heading font-medium text-foreground">
              Senior Software Engineer
            </p>
            <p className="mt-5 max-w-xl text-body text-secondary">
              Portfolio under development
            </p>
          </div>

          <aside
            aria-label="Professional details"
            className="w-full min-w-0 max-w-md justify-self-start rounded-surface border border-border bg-surface p-6 sm:p-7 lg:justify-self-end lg:p-8"
          >
            <section aria-label="Current employer" className="space-y-2">
              <div className="flex min-h-5 items-center gap-2">
                <svg
                  aria-hidden="true"
                  className="h-[18px] w-[18px] shrink-0 text-accent"
                  fill="none"
                  focusable="false"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                >
                  <rect x="3" y="7" width="18" height="14" rx="2" />
                  <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18m-11 0v2h4v-2" />
                </svg>
                <p className="font-mono text-label text-secondary">CURRENTLY AT</p>
              </div>
              <h2 className="break-words text-section-heading font-semibold text-foreground">
                Verisure
              </h2>
              <p className="break-words text-supporting text-secondary">
                Senior Software Engineer
              </p>
            </section>

            <div aria-hidden="true" className="my-8 border-t border-border" />

            <section aria-label="Engineering focus" className="space-y-2">
              <div className="flex min-h-5 items-center gap-2">
                <svg
                  aria-hidden="true"
                  className="h-[18px] w-[18px] shrink-0 text-accent"
                  fill="none"
                  focusable="false"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  viewBox="0 0 24 24"
                >
                  <path d="m8 8-4 4 4 4m8-8 4 4-4 4m-2-12-4 16" />
                </svg>
                <p className="font-mono text-label text-secondary">
                  ENGINEERING FOCUS
                </p>
              </div>
              <h2 className="break-words text-section-heading font-semibold text-foreground">
                Full-Stack &amp; AI
              </h2>
              <p className="break-words text-supporting text-secondary">
                Building software. Exploring AI.
              </p>
            </section>
          </aside>
        </section>

        <footer className="border-t border-border pt-5">
          <p className="font-mono text-supporting text-secondary">United Kingdom</p>
        </footer>
      </Container>
    </main>
  );
}
