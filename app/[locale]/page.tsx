import {
  ArrowRight,
  Award,
  FlaskConical,
  GraduationCap,
  Lightbulb,
  ShieldCheck,
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Reveal } from "@/components/motion/reveal";
import { HeroArt } from "@/components/home/hero-art";
import { FillMark } from "@/components/shared/fill-mark";
import {
  SectionHeading,
  SectionLink,
} from "@/components/shared/section-heading";
import { SocialHub } from "@/components/shared/social-hub";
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

const focusKeys = ["AI", "Cyber", "ISO", "Edu"];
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

type FocusItem = { title: string; description: string };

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
  const focusItems = t.raw("focusAreas.items") as FocusItem[];

  return (
    <>
      {/* Hero */}
      <section
        className={`${container} grid items-center gap-[clamp(28px,5vw,48px)] pb-[clamp(40px,7vw,96px)] pt-[clamp(40px,9vw,120px)] hero:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]`}
      >
        <div className="flex flex-col gap-[26px]">
          <p className="inline-flex items-center gap-2 self-start rounded-full border border-border bg-card px-3.5 py-1.5 text-sm text-muted-foreground">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full bg-primary shadow-[0_0_12px_var(--primary)]"
            />
            {t("hero.badge")}
          </p>
          <h1 className="font-display text-[clamp(2.125rem,5.4vw,4.5rem)] font-bold leading-[1.03] tracking-tight">
            {t("hero.title")}
          </h1>
          <p className="max-w-[36em] text-lg text-muted-foreground">
            {t("hero.subtitle")}
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/courses" className={buttonPrimary}>
              {t("hero.ctaPrimary")}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link href="/contact" className={buttonGhost}>
              {t("hero.ctaSecondary")}
            </Link>
          </div>
          <p className="text-sm text-muted-foreground">{t("hero.author")}</p>
        </div>
        <HeroArt label={t("hero.artLabel")} />
      </section>

      {/* Asosiy yo'nalishlar */}
      <section
        aria-labelledby="focus-title"
        className={`${container} pb-[clamp(56px,8vw,96px)]`}
      >
        <h2 id="focus-title" className="sr-only">
          {t("focusAreas.title")}
        </h2>
        <div className="rail grid gap-4 sm:grid-cols-2 nav:grid-cols-4">
          {focusItems.map((item, index) => (
            <div
              key={item.title}
              className="card-hover flex flex-col gap-2.5 rounded-2xl border border-border bg-card p-6"
            >
              <span className="font-display text-[15px] font-bold text-primary">
                {focusKeys[index % focusKeys.length]}
              </span>
              <h3 className="font-display text-xl font-bold tracking-tight">
                {item.title}
              </h3>
              <p className="text-[15px] text-muted-foreground">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Onlayn kurslar */}
      <section
        aria-labelledby="courses-title"
        className="border-t border-border bg-gradient-to-b from-transparent to-secondary/55"
      >
        <div className={`${section} flex flex-col gap-9`}>
          <Reveal>
            <SectionHeading
              id="courses-title"
              title={t("courses.title")}
              subtitle={t("courses.subtitle")}
              aside={
                <SectionLink href="/courses">{t("courses.cta")}</SectionLink>
              }
            />
          </Reveal>
          <div className="rail grid gap-5 sm:grid-cols-2 nav:grid-cols-3">
            {courses.map((course) => (
              <CourseCard key={course.slug} course={course} locale={locale} />
            ))}
          </div>
        </div>
      </section>

      {/* Xizmatlar */}
      <section
        aria-labelledby="services-title"
        className={`${section} grid items-start gap-10 nav:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]`}
      >
        <Reveal className="flex flex-col gap-3.5 nav:sticky nav:top-[100px]">
          <h2
            id="services-title"
            className="font-display text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.05] tracking-tight"
          >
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
          <SocialHub locale={locale} />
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
