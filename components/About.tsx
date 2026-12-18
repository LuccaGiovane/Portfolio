import { stack } from "@/lib/data";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="bg-bg-alt px-6 py-20">
      <div className="container mx-auto max-w-4xl">
        <SectionHeading number="01">About</SectionHeading>

        {/* Colunas iguais: com cinco grupos de tecnologias, a coluna da stack
            precisa de largura para não ficar muito mais alta que o texto. */}
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="mb-4 text-subtext">
              I&apos;m a full-stack developer from Londrina, Brazil, with a B.Sc.
              in Computer Science from the State University of Londrina (UEL,
              2025).
            </p>
            <p className="mb-4 text-subtext">
              At TARS, I work as a Full-Stack Developer and Tech Lead. I&apos;m
              leading the rebuild of the company&apos;s internal system, writing
              a new version from scratch with TypeScript, NestJS, Next.js and
              Prisma. Alongside that, I build process automations and
              integrations with external APIs, and I set up the CI/CD pipelines
              that build and deploy our applications.
            </p>
            <p className="text-subtext">
              I&apos;m also a technical reference for the team: I help other
              developers troubleshoot problems, support technical and product
              decisions, and review code for Echofy, a product that connects
              clients with service operations.
            </p>
          </div>

          <div>
            <h3 className="mb-6 font-display text-xl font-semibold text-text">
              Tech Stack
            </h3>
            <div className="space-y-6">
              {stack.map((group) => (
                <div key={group.label}>
                  <h4 className="mb-3 font-mono text-xs uppercase tracking-wider text-muted">
                    {group.label}
                  </h4>
                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="cursor-default rounded-md border border-border bg-surface px-3 py-1.5 text-sm text-subtext transition-colors duration-300 hover:border-accent hover:text-text"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
