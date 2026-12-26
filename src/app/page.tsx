import { ActionLink } from "@/components/action-link";
import { BrandMark } from "@/components/brand-mark";
import { Container } from "@/components/container";
import {
  BriefcaseIcon,
  CodeIcon,
  ConstructionIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
} from "@/components/icons";
import { StructuredData } from "@/components/structured-data";
import { siteConfig } from "@/lib/site-config";

export default function Home() {
  return (
    <>
      <StructuredData />
      <div className="relative isolate min-h-svh overflow-x-clip bg-background text-foreground">
        <div aria-hidden="true" className="page-atmosphere" />

        <Container className="relative z-10 flex min-h-svh flex-col py-6 sm:py-8 lg:py-10">
          <header className="flex items-center justify-between border-b border-border pb-4 sm:pb-5">
            <BrandMark />
            <span className="text-supporting font-medium text-secondary">
              {siteConfig.domain}
            </span>
          </header>

          <main className="flex flex-col lg:flex-1">
            <section
              aria-labelledby="intro-title"
              className="grid gap-y-12 py-12 md:py-14 lg:flex-1 lg:grid-cols-[minmax(0,1.4fr)_minmax(18rem,1fr)] lg:items-center lg:gap-x-16 lg:py-16 xl:gap-x-20"
            >
              <div className="max-w-2xl entrance">
                <p className="inline-flex items-center gap-2 font-mono text-label text-accent">
                  <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-accent" />
                  PORTFOLIO COMING SOON
                </p>

                <p className="mt-8 text-supporting text-secondary">Hello, I&apos;m</p>
                <h1
                  className="mt-2 break-words text-display font-semibold text-foreground sm:text-display-large"
                  id="intro-title"
                >
                  {siteConfig.personName}<span className="text-accent">.</span>
                </h1>
                <p className="mt-5 text-xl font-medium text-foreground sm:text-page-heading">
                  {siteConfig.jobTitle}
                </p>
                <p className="mt-5 max-w-xl text-body text-secondary">
                  Building meaningful software, solving complex problems and
                  exploring the possibilities of artificial intelligence.
                </p>

                <div className="mt-8 flex flex-col gap-3 min-[400px]:flex-row min-[400px]:flex-wrap">
                  <ActionLink
                    aria-label="Let's connect on LinkedIn"
                    className="w-full gap-2 active:translate-y-px min-[400px]:w-auto"
                    href={siteConfig.socialProfiles.linkedIn}
                    rel="noopener noreferrer"
                    target="_blank"
                  >
                    <LinkedInIcon />
                    Let&apos;s connect
                  </ActionLink>
                  <ActionLink
                    aria-label="Get in touch by email"
                    className="w-full gap-2 active:translate-y-px min-[400px]:w-auto"
                    href={`mailto:${siteConfig.contactEmail}`}
                    variant="secondary"
                  >
                    <MailIcon />
                    Get in touch
                  </ActionLink>
                </div>

                <p className="mt-8 flex items-center gap-2 text-supporting text-secondary">
                  <MapPinIcon className="text-accent" />
                  {siteConfig.country}
                </p>
              </div>

              <aside
                aria-label="Professional details"
                className="entrance entrance-panel w-full min-w-0 max-w-md justify-self-start rounded-surface border border-border bg-surface p-6 sm:p-7 lg:justify-self-end lg:p-8"
              >
                <section aria-label="Current employer" className="space-y-2">
                  <div className="flex min-h-5 items-center gap-2">
                    <BriefcaseIcon className="text-accent" />
                    <p className="font-mono text-label text-secondary">
                      CURRENTLY AT
                    </p>
                  </div>
                  <h2 className="break-words text-section-heading font-semibold text-foreground">
                    {siteConfig.employer}
                  </h2>
                  <p className="break-words text-supporting text-secondary">
                    {siteConfig.jobTitle}
                  </p>
                </section>

                <div aria-hidden="true" className="my-8 border-t border-border" />

                <section aria-label="Engineering focus" className="space-y-2">
                  <div className="flex min-h-5 items-center gap-2">
                    <CodeIcon className="text-accent" />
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

            <section
              aria-labelledby="announcement-title"
              className="entrance entrance-announcement"
            >
              <div className="flex items-start gap-4 rounded-surface border border-border bg-surface/70 p-4 sm:p-5">
                <ConstructionIcon className="mt-0.5 text-accent" />
                <div className="min-w-0">
                  <h2
                    className="text-supporting font-semibold text-foreground"
                    id="announcement-title"
                  >
                    Something exciting is in development.
                  </h2>
                  <p className="mt-1 text-supporting text-secondary">
                    A collection of my professional experience, engineering
                    projects and experiments in AI. Coming soon.
                  </p>
                </div>
              </div>
            </section>

          </main>

          <footer className="mt-8 flex flex-col gap-4 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-supporting text-secondary">
              &copy; {siteConfig.personName}
            </p>
            <nav aria-label="Social and contact links" className="flex gap-2">
              <a
                aria-label="GitHub profile"
                className="inline-flex size-11 items-center justify-center rounded-control text-secondary hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                href={siteConfig.socialProfiles.github}
                rel="noopener noreferrer"
                target="_blank"
              >
                <GitHubIcon />
              </a>
              <a
                aria-label="LinkedIn profile"
                className="inline-flex size-11 items-center justify-center rounded-control text-secondary hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                href={siteConfig.socialProfiles.linkedIn}
                rel="noopener noreferrer"
                target="_blank"
              >
                <LinkedInIcon />
              </a>
              <a
                aria-label="Email Yash Mishra"
                className="inline-flex size-11 items-center justify-center rounded-control text-secondary hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                href={`mailto:${siteConfig.contactEmail}`}
              >
                <MailIcon />
              </a>
            </nav>
          </footer>
        </Container>
      </div>
    </>
  );
}