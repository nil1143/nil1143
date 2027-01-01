import { experiences, skills } from "@/constants";
import { site } from "@/constants/site";

const certifications = [
  "CompTIA Security+",
  "IBM Web Development Fundamentals",
];

const education = [
  {
    title: "Web Authoring, QQI Level 5",
    school: "Limerick College of Further Education",
  },
  { title: "High School Diploma", school: "ZSZ & LO, Włodawa, Poland" },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        About
      </h1>
      <p className="mt-4 max-w-3xl text-lg text-muted-foreground">
        {site.about}
      </p>

      <div className="mt-10 grid gap-12 lg:grid-cols-3">
        <section aria-labelledby="experience" className="lg:col-span-2">
          <h2 id="experience" className="text-2xl font-semibold">
            Experience
          </h2>
          <ul className="mt-6 space-y-10">
            {experiences.map((experience) => (
              <li key={experience.company_name}>
                <h3 className="text-lg font-semibold">{experience.title}</h3>
                <p className="text-muted-foreground">
                  {experience.company_name}
                </p>
                <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-primary">
                  {experience.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <div className="space-y-10">
          <section aria-labelledby="certifications">
            <h2 id="certifications" className="text-xl font-semibold">
              Certifications
            </h2>
            <ul className="mt-3 space-y-1">
              {certifications.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="education">
            <h2 id="education" className="text-xl font-semibold">
              Education
            </h2>
            <ul className="mt-3 space-y-3">
              {education.map(({ title, school }) => (
                <li key={title}>
                  {title}
                  <span className="block text-sm text-muted-foreground">
                    {school}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="languages">
            <h2 id="languages" className="text-xl font-semibold">
              Languages
            </h2>
            <p className="mt-3">English, Polish</p>
          </section>

          <section aria-labelledby="skills">
            <h2 id="skills" className="text-xl font-semibold">
              Skills
            </h2>
            <dl className="mt-3 space-y-3">
              {skills.map(({ group, items }) => (
                <div key={group}>
                  <dt className="text-sm text-muted-foreground">{group}</dt>
                  <dd>{items.map((tech) => tech.name).join(", ")}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </div>
    </div>
  );
}
