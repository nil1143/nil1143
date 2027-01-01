import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "How I work with AI – Tomasz Nilipiuk",
  description:
    "How Tomasz Nilipiuk plans, limits and checks the work of an AI coding agent, with one real bug found in review.",
};

const atelierFiles = "https://github.com/nil1143/atelier-store/blob/main";

const origins = [
  {
    label: "Built with an AI agent",
    text: "Nil Dental Studio, Atelier Store and the current version of this site. Claude Code wrote the code.",
  },
  {
    label: "Written without AI",
    text: "JobSearch, Evently, Streamify, nilAI and Agency App.",
  },
];

const steps = [
  {
    title: "Plan",
    text: "For changes that are hard to undo, such as the database, payments or deployment, I ask for a plan first. No code changes until I approve it.",
  },
  {
    title: "Branch",
    text: "Each feature gets its own branch, so main stays stable.",
  },
  {
    title: "Build",
    text: "The agent writes the code, following the rules I keep in the project.",
  },
  {
    title: "Check",
    text: "Type check, tests and a production build, then a look at the result in the browser.",
  },
  {
    title: "Review",
    text: "Another agent with a clean context looks for problems. A finding is only a claim until it is confirmed in the code.",
  },
  {
    title: "Pull request",
    text: "Nothing is committed or pushed without my approval, and I merge it myself.",
  },
];

const failure = [
  "The refund goes through, but saving it to the database fails.",
  "Stripe gets no confirmation, so it sends the same event again.",
  "In the meantime, the time slot becomes free.",
  "The code finds a paid visit, a free slot and no trace of a refund, so it confirms the visit.",
];

const limits = [
  {
    title: "Ask",
    how: "A written rule in CLAUDE.md. The agent can still miss it, so I rely on this only when one mistake does no lasting harm.",
    example: "how to write commit messages, where to put temporary scripts",
  },
  {
    title: "Approve",
    how: "The agent has to stop and wait for my yes.",
    example: "git commit, git push",
  },
  {
    title: "Block",
    how: "The settings refuse it, whatever the prompt says.",
    example:
      "reading .env files. The review agent also has no editing tools, only reading and searching.",
  },
];

const files = [
  {
    name: "CLAUDE.md",
    href: `${atelierFiles}/CLAUDE.md`,
    text: "Project rules and the reasons behind them",
  },
  {
    name: "feature-reviewer",
    href: `${atelierFiles}/.claude/agents/feature-reviewer.md`,
    text: "The read-only review agent",
  },
  {
    name: "build-ui",
    href: `${atelierFiles}/.claude/skills/build-ui/SKILL.md`,
    text: "Steps the agent follows when it builds a page",
  },
];

const CodeBlock = ({ label, children }: { label: string; children: string }) => (
  <figure className="rounded-lg border bg-card p-4">
    <figcaption className="text-sm font-medium text-primary">{label}</figcaption>
    <pre className="mt-2 whitespace-pre-wrap font-mono text-sm wrap-anywhere">
      <code>{children}</code>
    </pre>
  </figure>
);

export default function HowIWorkWithAiPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <header className="max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          How I work with AI
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          The agent writes code. I make the decisions, set the limits and check
          the result.
        </p>
      </header>

      <section aria-labelledby="origins" className="mt-14">
        <h2 id="origins" className="text-2xl font-semibold">
          What I built, and how
        </h2>
        <dl className="mt-6 grid gap-6 md:grid-cols-2 md:gap-12">
          {origins.map(({ label, text }) => (
            <div key={label}>
              <dt className="font-semibold">{label}</dt>
              <dd className="mt-1 text-muted-foreground">{text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="workflow" className="mt-14">
        <h2 id="workflow" className="text-2xl font-semibold">
          My workflow
        </h2>
        <p className="mt-4 max-w-prose">
          This is how I worked on Nil Dental Studio. I learned the method in a
          course, where I built Atelier Store, and then used it on a different
          kind of app.
        </p>
        <ol className="mt-6 grid gap-x-12 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map(({ title, text }, index) => (
            <li key={title}>
              <h3 className="font-semibold">
                <span className="mr-2 text-primary">{index + 1}.</span>
                {title}
              </h3>
              <p className="mt-1 text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="bug" className="mt-14">
        <h2 id="bug" className="text-2xl font-semibold">
          A bug the review caught
        </h2>
        <p className="mt-4 max-w-prose">
          In Nil Dental, a patient can pay so late that someone else already has
          the time slot. The code then has to refund the payment. The agent
          wrote the two steps in the wrong order.
        </p>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          <CodeBlock label="Before: refund, then save">
            {`await refundPayment(row.id, paymentIntentId);
await markExpiredAppointmentRefunded(row.id, paymentIntentId);`}
          </CodeBlock>
          <CodeBlock label="After: save, then refund">
            {`await markExpiredAppointmentRefunded(row.id, paymentIntentId);
await refundPayment(row.id, paymentIntentId);`}
          </CodeBlock>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <h3 className="font-semibold">What could have happened</h3>
            <ol className="mt-3 list-decimal space-y-2 pl-5 marker:text-primary">
              {failure.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p className="mt-3">
              The patient would have a confirmed visit and their money back.
            </p>
          </div>
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold">Why the new order works</h3>
              <p className="mt-3">
                Once the visit is marked for a refund, the code can never
                confirm it. If something fails after that, a retry only repeats
                the refund, and Stripe recognises the repeat and pays out once.
              </p>
            </div>
            <div>
              <h3 className="font-semibold">How it was found</h3>
              <p className="mt-3">
                All 41 tests passed, but none of them covered payments. Before
                the final review I gave four agents one area each: database,
                payments, sign-in and translations. They were told not to change
                any code. The one reading payments found it.
              </p>
            </div>
          </div>
        </div>
        <Button asChild variant="outline" className="mt-8">
          <a
            href="https://github.com/nil1143/nil-dental-studio/commit/59ff800"
            target="_blank"
            rel="noopener noreferrer"
          >
            See the commit
          </a>
        </Button>
      </section>

      <section aria-labelledby="limits" className="mt-14">
        <h2 id="limits" className="text-2xl font-semibold">
          How I set limits
        </h2>
        <ul className="mt-6 grid gap-8 md:grid-cols-3 md:gap-12">
          {limits.map(({ title, how, example }) => (
            <li key={title}>
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-1">{how}</p>
              <p className="mt-3 text-sm text-muted-foreground">
                Example: {example}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="files" className="mt-14">
        <h2 id="files" className="text-2xl font-semibold">
          See the real files
        </h2>
        <p className="mt-4">These are from the Atelier Store repository.</p>
        <ul className="mt-4 space-y-3">
          {files.map(({ name, href, text }) => (
            <li key={name}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary underline underline-offset-4"
              >
                {name}
              </a>
              <span className="text-muted-foreground">: {text}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-14 flex flex-wrap gap-3 border-t pt-10">
        <Button asChild>
          <Link href="/projects/nil-dental">
            Nil Dental case study
            <ArrowRight />
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/contact">Get in touch</Link>
        </Button>
      </div>
    </div>
  );
}
