import { Link } from "sendary/Link";

import site from "@/site.config";
import { getPageTitle } from "@/lib/site";
import { compileMdx } from "@/mdx/compile";
import { Content } from "@/mdx/content";

export async function getStaticProps() {
  if (!site.home.readmeUrl) {
    return { compiled: "" };
  }

  try {
    const response = await fetch(site.home.readmeUrl);

    if (!response.ok) {
      throw new Error(`Failed to load README: ${response.status}`);
    }

    const raw = await response.text();
    const compiled = await compileMdx(raw);

    return { compiled };
  } catch (error) {
    console.warn(`[site] ${(error as Error).message}`);
    return { compiled: "" };
  }
}

export default function HomePage({
  props: { compiled },
}: {
  props: {
    compiled: string;
  };
}) {
  return (
    <>
      <title>{getPageTitle()}</title>

      <section className="home-intro">
        <div className="home-intro-inner">
          <h1>{site.home.heading}</h1>
          {site.home.description && (
            <p className="home-lead">{site.home.description}</p>
          )}

          <div className="home-actions">
            {site.home.actions.map((action, index) => (
              <Link
                href={action.href}
                key={action.href}
                className={
                  index === 0 ? "home-btn home-btn-primary" : "home-btn"
                }
              >
                {action.label}
              </Link>
            ))}

            {site.home.command && (
              <code className="home-command">{site.home.command}</code>
            )}
          </div>
        </div>
      </section>

      {compiled && (
        <section className="home-readme">
          <div className="home-readme-inner">
            <div className="content-container post">
              <Content content={compiled}></Content>
            </div>
          </div>
        </section>
      )}
    </>
  );
}