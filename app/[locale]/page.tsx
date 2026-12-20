import type { ReactNode } from "react";
import {
  ArrowRight,
  Award,
  Check,
  FlaskConical,
  GraduationCap,
  Lightbulb,
  ShieldCheck,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/motion/reveal";
import { HeroArt } from "@/components/home/hero-art";
import { OfferCards } from "@/components/home/offer-cards";
import {
  AgentVisual,
  AvtopostVisual,
} from "@/components/home/offer-visuals";
import { FillMark } from "@/components/shared/fill-mark";
import {
  SectionHeading,
  SectionLink,
} from "@/components/shared/section-heading";
import { SocialHub } from "@/components/shared/social-hub";
import { SocialLinks } from "@/components/shared/social-links";
import { ProjectCard } from "@/components/projects/project-card";
import { CourseCard } from "@/components/courses/course-card";
import { FeaturedVideo } from "@/components/media/featured-video";
import { MediaList } from "@/components/media/media-list";
import { ContactForm } from "@/components/contact/contact-form";
import { getFeaturedProjects } from "@/lib/content/projects";
import { getAllCourses } from "@/lib/content/courses";
import { getAllCertificates } from "@/lib/content/certificates";
import { getAllServices } from "@/lib/content/services";
import { getSocialLinks } from "@/lib/content/social-links";
import type { AppLocale } from "@/i18n/routing";

const serviceIcons = {
  GraduationCap,
  Lightbulb,
  ShieldCheck,
  FlaskConical,
} as const;

const container = "mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8";
const section = `${container} py-14 sm:py-24`;
const buttonBase =
  "inline-flex min-h-12 items-center gap-2.5 rounded-full border px-[22px] text-[15px] font-semibold transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0";
const buttonPrimary = `${buttonBase} border-transparent bg-primary text-primary-foreground hover:shadow-[0_10px_34px_var(--glow)]`;
const buttonGhost = `${buttonBase} border-border text-foreground hover:border-primary`;

const h2Class =
  "font-display text-[clamp(1.875rem,4vw,3rem)] font-bold leading-[1.05] tracking-tight";

type ProcessStep = { title: string; description: string };

function OfferKicker({
  index,
  children,
}: {
  index: number;
  children: ReactNode;
}) {
  return (
    <p className="flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-primary">
      <span
        aria-hidden="true"
        className="font-display text-sm tabular-nums text-muted-foreground"
      >
        0{index}
      </span>
      <span aria-hidden="true" className="h-px w-8 bg-primary" />
      {children}
    </p>
  );
}

function PointList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-[15px]">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-glow text-primary">
            <Check size={13} strokeWidth={2.6} aria-hidden="true" />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Aloqa sahifasiga olib boradi va formadagi mavzuni oldindan to'ldiradi. */
function RequestLink({
  topic,
  children,
}: {
  topic: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={{ pathname: "/contact", query: { topic } }}
      className={`${buttonPrimary} self-start`}
    >
      {children}
      <ArrowRight size={16} aria-hidden="true" />
    </Link>
  );
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = (await params) as { locale: AppLocale };
  const t = await getTranslations({ locale, namespace: "home" });
  const tCommon = await getTranslations({ locale, namespace: "common" });
  const tProjects = await getTranslations({ locale, namespace: "projects" });

  const courses = getAllCourses().slice(0, 3);
  const services = (await getAllServices()).slice(0, 4);
  const projects = getFeaturedProjects(3);
  const certificates = getAllCertificates().slice(0, 4);
  const social = getSocialLinks();
  const rotatorWords = t.raw("hero.rotator") as string[];
  const avtopostPoints = t.raw("offers.items.avtopost.points") as string[];
  const agentPoints = t.raw("offers.items.agents.points") as string[];
  const agentExamples = t.raw("offers.items.agents.examples") as string[];
  const educationPoints = t.raw("offers.items.education.points") as string[];
  const processSteps = t.raw("process.steps") as ProcessStep[];

  return (
    <>
      {/* Hero: asl ikki ustunli bosh oyna, harakatlar bilan */}
      <section
        className={`${container} grid items-center gap-[clamp(28px,5vw,48px)] pb-[clamp(40px,6vw,72px)] pt-[clamp(40px,9vw,120px)] hero:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]`}
      >
        <div className="flex flex-col gap-[26px]">
          <p className="hero-in inline-flex items-center gap-2 self-start rounded-full border border-border bg-card px-3.5 py-1.5 text-sm text-muted-foreground">
            <span
              aria-hidden="true"
              className="pulse-dot h-2 w-2 shrink-0 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]"
            />
            {t("hero.badge")}
          </p>
          <h1
            className="hero-in font-display text-[clamp(2.125rem,5.4vw,4.5rem)] font-bold leading-[1.03] tracking-tight"
            style={{ animationDelay: "90ms" }}
          >
            {t("hero.title")}
          </h1>
          <p
            className="hero-in flex flex-wrap items-center gap-x-2.5 font-display text-[clamp(1.125rem,2.2vw,1.5rem)] font-semibold"
            style={{ animationDelay: "180ms" }}
          >
            <span className="text-muted-foreground">
              {t("hero.rotatorLabel")}:
            </span>
            <span className="sr-only">{rotatorWords.join(", ")}</span>
            <span aria-hidden="true" className="word-rotator text-primary">
              <span>
                {[...rotatorWords, rotatorWords[0]].map((word, index) => (
                  <span key={`${word}-${index}`}>{word}</span>
                ))}
              </span>
            </span>
          </p>
          <p
            className="hero-in max-w-[36em] text-lg text-muted-foreground"
            style={{ animationDelay: "270ms" }}
          >
            {t("hero.subtitle")}
          </p>
          <div
            className="hero-in flex flex-wrap gap-3"
            style={{ animationDelay: "360ms" }}
          >
            <Link href="/contact" className={buttonPrimary}>
              {t("hero.ctaPrimary")}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/#takliflar" className={buttonGhost}>
              {t("hero.ctaSecondary")}
            </Link>
          </div>
          <div
            className="hero-in flex flex-wrap items-center gap-3 text-sm text-muted-foreground"
            style={{ animationDelay: "450ms" }}
          >
            <span>{t("hero.socialLabel")}</span>
            <SocialLinks />
          </div>
          <p
            className="hero-in text-sm text-muted-foreground"
            style={{ animationDelay: "540ms" }}
          >
            {t("hero.author")}
          </p>
        </div>
        <div className="hero-in" style={{ animationDelay: "200ms" }}>
          <HeroArt label={t("hero.artLabel")} />
        </div>
      </section>

      {/* Uchta taklif */}
      <section
        id="takliflar"
        aria-labelledby="offers-title"
        className={`${container} scroll-mt-28 pb-[clamp(56px,8vw,96px)]`}
      >
        <h2 id="offers-title" className="sr-only">
          {t("offers.title")}
        </h2>
        <Reveal>
          <OfferCards locale={locale} />
        </Reveal>
      </section>

      {/* 01 — Avtopost */}
      <section
        id="avtopost"
        aria-labelledby="avtopost-title"
        className="scroll-mt-24 border-t border-border"
      >
        <div
          className={`${section} grid items-center gap-10 nav:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] nav:gap-16`}
        >
          <Reveal className="flex flex-col gap-5">
            <OfferKicker index={1}>
              {t("offers.items.avtopost.tag")}
            </OfferKicker>
            <h2 id="avtopost-title" className={h2Class}>
              {t("offers.items.avtopost.title")}
            </h2>
            <p className="text-[17px] text-muted-foreground">
              {t("offers.items.avtopost.lead")}
            </p>
            <PointList items={avtopostPoints} />
            <RequestLink topic="avtopost">{t("offers.request")}</RequestLink>
          </Reveal>
          <Reveal delay={0.1}>
            <AvtopostVisual
              label={t("offers.avtopostVisual.label")}
              inputTitle={t("offers.avtopostVisual.inputTitle")}
              inputs={t.raw("offers.avtopostVisual.inputs") as string[]}
              core={t("offers.avtopostVisual.core")}
              queueTitle={t("offers.avtopostVisual.queueTitle")}
              queue={t.raw("offers.avtopostVisual.queue") as string[]}
              note={t("offers.sampleNote")}
            />
          </Reveal>
        </div>
      </section>

      {/* 02 — AI agentlar */}
      <section
        id="ai-agentlar"
        aria-labelledby="agents-title"
        className="scroll-mt-24 border-t border-border bg-gradient-to-b from-secondary/55 to-transparent"
      >
        <div
          className={`${section} grid items-center gap-10 nav:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] nav:gap-16`}
        >
          <Reveal className="nav:order-2 flex flex-col gap-5">
            <OfferKicker index={2}>{t("offers.items.agents.tag")}</OfferKicker>
            <h2 id="agents-title" className={h2Class}>
              {t("offers.items.agents.title")}
            </h2>
            <p className="text-[17px] text-muted-foreground">
              {t("offers.items.agents.lead")}
            </p>
            <PointList items={agentPoints} />
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="text-muted-foreground">
                {t("offers.items.agents.examplesLabel")}:
              </span>
              {agentExamples.map((example) => (
                <span
                  key={example}
                  className="rounded-full border border-border bg-card px-3 py-1.5 font-medium"
                >
                  {example}
                </span>
              ))}
            </div>
            <RequestLink topic="agents">{t("offers.request")}</RequestLink>
          </Reveal>
          <Reveal delay={0.1} className="nav:order-1">
            <AgentVisual
              label={t("offers.agentVisual.label")}
              title={t("offers.agentVisual.title")}
              status={t("offers.agentVisual.status")}
              steps={t.raw("offers.agentVisual.steps") as string[]}
              note={t("offers.sampleNote")}
            />
          </Reveal>
        </div>
      </section>

      {/* 03 — O'qishlar */}
      <section
        id="oqishlar"
        aria-labelledby="education-title"
        className="scroll-mt-24 border-t border-border"
      >
        <div className={`${section} flex flex-col gap-9`}>
          <Reveal className="grid items-end gap-6 nav:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] nav:gap-16">
            <div className="flex flex-col gap-5">
              <OfferKicker index={3}>
                {t("offers.items.education.tag")}
              </OfferKicker>
              <h2 id="education-title" className={h2Class}>
                {t("offers.items.education.title")}
              </h2>
              <p className="text-[17px] text-muted-foreground">
                {t("offers.items.education.lead")}
              </p>
            </div>
            <div className="flex flex-col gap-5">
              <PointList items={educationPoints} />
              <div className="flex flex-wrap gap-3">
                <RequestLink topic="education">
                  {t("offers.request")}
                </RequestLink>
                <Link href="/courses" className={buttonGhost}>
                  {t("offers.items.education.cta")}
                </Link>
              </div>
            </div>
          </Reveal>
          <div className="rail grid gap-5 sm:grid-cols-2 nav:grid-cols-3">
            {courses.map((course) => (
              <CourseCard key={course.slug} course={course} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      {/* Qanday ishlaymiz */}
      <section
        aria-labelledby="process-title"
        className="border-t border-border bg-secondary/60"
      >
        <div className={`${section} flex flex-col gap-9`}>
          <Reveal>
            <SectionHeading id="process-title" title={t("process.title")} />
          </Reveal>
          <ol className="grid gap-4 sm:grid-cols-2 nav:grid-cols-4">
            {processSteps.map((step, index) => (
              <li
                key={step.title}
                className="relative flex flex-col gap-2.5 rounded-2xl border border-border bg-card p-6 backdrop-blur-[10px]"
              >
                <span
                  aria-hidden="true"
                  className="font-display text-[40px] font-bold leading-none text-primary/70"
                >
                  0{index + 1}
                </span>
                <h3 className="font-display text-xl font-bold tracking-tight">
                  {step.title}
                </h3>
                <p className="text-[15px] text-muted-foreground">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Boshqa xizmatlar */}
      <section
        aria-labelledby="services-title"
        className={`${section} grid items-start gap-10 nav:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]`}
      >
        <Reveal className="flex flex-col gap-3.5 nav:sticky nav:top-[100px]">
          <h2 id="services-title" className={h2Class}>
            {t("services.title")}
          </h2>
          <p className="text-[17px] text-muted-foreground">
            {t("services.subtitle")}
          </p>
          <Link href="/services" className={`${buttonGhost} mt-2 self-start`}>
            {t("services.cta")}
          </Link>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {services.map((service) => {
            const Icon =
              serviceIcons[service.icon as keyof typeof serviceIcons] ??
              Lightbulb;
            return (
              <div
                key={service.slug}
                className="card-hover flex flex-col gap-2.5 rounded-2xl border border-border bg-card p-[26px]"
              >
                <Icon
                  size={28}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="text-primary"
                />
                <h3 className="font-display text-xl font-bold tracking-tight">
                  {service.title[locale]}
                </h3>
                <p className="text-[15px] text-muted-foreground">
                  {service.description[locale]}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bajarilgan loyihalar */}
      <section
        aria-labelledby="projects-title"
        className="border-t border-border"
      >
        <div className={`${section} flex flex-col gap-9`}>
          <Reveal>
            <SectionHeading
              id="projects-title"
              title={t("projects.title")}
              aside={
                <SectionLink href="/projects">{t("projects.cta")}</SectionLink>
              }
            />
          </Reveal>
          <div className="rail grid gap-5 sm:grid-cols-2 nav:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                locale={locale}
                categoryLabel={tProjects(`categories.${project.category}`)}
                viewDetailsLabel={tProjects("viewDetails")}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Sertifikatlar va tashakkurnomalar */}
      <section
        aria-labelledby="certificates-title"
        className="border-y border-border bg-secondary/60"
      >
        <div className={`${section} flex flex-col gap-9`}>
          <Reveal>
            <SectionHeading
              id="certificates-title"
              title={t("certificates.title")}
              subtitle={t("certificates.subtitle")}
              aside={
                <SectionLink href="/certificates">
                  {t("certificates.cta")}
                </SectionLink>
              }
            />
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 nav:grid-cols-4">
            {certificates.map((certificate) => (
              <figure
                key={certificate.slug}
                className="card-hover flex flex-col gap-3 rounded-2xl border border-border bg-card p-3.5"
              >
                <div className="grid aspect-[4/3] place-items-center rounded-xl border border-border bg-secondary bg-[repeating-linear-gradient(135deg,transparent_0_14px,var(--glow)_14px_15px)]">
                  <Award
                    size={40}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className="text-primary"
                  />
                  <span className="sr-only">{t("certificates.imageSlot")}</span>
                </div>
                <figcaption className="flex flex-col gap-1.5">
                  <strong className="text-[15px] leading-snug">
                    {certificate.title[locale]}
                  </strong>
                  <span className="text-[13px] text-muted-foreground">
                    {certificate.issuer}
                  </span>
                  {certificate.draft && (
                    <FillMark className="self-start">
                      {tCommon("sample")}
                    </FillMark>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Video va maqolalar */}
      <section
        aria-labelledby="media-title"
        className={`${section} grid items-start gap-8 nav:grid-cols-2`}
      >
        <div className="flex flex-col gap-[18px]">
          <h2
            id="media-title"
            className="font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.05] tracking-tight"
          >
            {t("media.title")}
          </h2>
          <FeaturedVideo locale={locale} />
        </div>
        <div className="flex flex-col gap-3 pt-1">
          <div className="mb-1.5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-[17px] text-muted-foreground">
              {t("media.subtitle")}
            </p>
            <SectionLink href="/media">{t("media.cta")}</SectionLink>
          </div>
          <MediaList locale={locale} limit={3} />
        </div>
      </section>

      {/* Ijtimoiy tarmoqlar markazi */}
      <section
        aria-labelledby="social-title"
        className="border-t border-border"
      >
        <div className={`${section} flex flex-col gap-8`}>
          <Reveal>
            <SectionHeading
              id="social-title"
              title={t("social.title")}
              subtitle={t("social.subtitle")}
            />
          </Reveal>
          <SocialHub locale={locale} followLabel={t("social.follow")} />
        </div>
      </section>

      {/* Aloqa */}
      <section
        aria-labelledby="contact-title"
        className="border-t border-border bg-secondary/65"
      >
        <div className={`${section} grid gap-10 nav:grid-cols-2`}>
          <div className="flex flex-col gap-[18px]">
            <h2
              id="contact-title"
              className="font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.05] tracking-tight"
            >
              {t("contact.title")}
            </h2>
            <p className="text-[17px] text-muted-foreground">
              {t("contact.subtitle")}
            </p>
            <dl className="grid grid-cols-[max-content_1fr] gap-x-5 gap-y-3 text-[15px]">
              <dt className="text-muted-foreground">{t("contact.email")}</dt>
              <dd>
                {social.email ? (
                  <a
                    href={`mailto:${social.email}`}
                    className="font-medium text-primary hover:text-accent"
                  >
                    {social.email}
                  </a>
                ) : (
                  <FillMark />
                )}
              </dd>
              <dt className="text-muted-foreground">{t("contact.telegram")}</dt>
              <dd>
                {social.telegram ? (
                  <a
                    href={social.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-primary hover:text-accent"
                  >
                    {social.telegram.replace(/^https?:\/\//, "")}
                  </a>
                ) : (
                  <FillMark />
                )}
              </dd>
              <dt className="text-muted-foreground">{t("contact.address")}</dt>
              <dd>{social.address ? social.address[locale] : <FillMark />}</dd>
            </dl>
          </div>
          <div className="rounded-2xl border border-border bg-card p-7 backdrop-blur-[10px]">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
