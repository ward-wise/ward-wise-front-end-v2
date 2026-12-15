import { createFileRoute } from "@tanstack/react-router";
import classNames from "classnames";
import Button from "@/components/Button";
import Logo from "@/components/Logo";
import SectionHeader from "@/components/SectionHeader";
import TeamCard from "@/components/TeamCard";
import styles from "@/styles/About.module.css";

export const Route = createFileRoute("/about")({
  // The page will load live data (nominations, metric history, photos), so per AGENTS.md it isn't prerendered.
  ssr: false,
  head: () => ({
    meta: [
      { title: "About | Ward Wise" },
      {
        name: "description",
        content:
          "Ward Wise turns Chicago's open data into measures of neighborhood wellbeing that anyone can explore, weight and compare.",
      },
    ],
  }),
  component: About,
});

const PRINCIPLES = [
  {
    title: "Built from public records",
    body: "Every measure comes from an agency or open dataset, and the metric dictionary names the source for each one.",
  },
  {
    title: "Shaped by residents",
    body: "Many measures started as resident nominations, from parking difficulty to lead in park water fountains.",
  },
  {
    title: "The same for every ward",
    body: "One method covers all 50 wards and 77 community areas, so any two places can be compared fairly.",
  },
  {
    title: "Open to everyone",
    body: "The site is free with no login, and the data is available through a public API.",
  },
];

// In ward order, then the rest of Chicagoland. Photos live in public/team.
const TEAM = [
  {
    name: "Harry Brisson",
    photo: "harry-brisson",
    role: "12th Ward · Data coordinator",
    github: "HarryBrisson",
    linkedin: "https://www.linkedin.com/in/ejbrisson/",
  },
  {
    name: "Angel Carbajal",
    photo: "angel-carbajal",
    role: "33rd Ward · UX and design",
    github: "zyplos",
    linkedin: "https://www.linkedin.com/in/angel-carbajal/",
  },
  {
    name: "Connor Florczyk",
    photo: "connor-florczyk",
    role: "42nd Ward · UX and reporting",
    github: "cflorczyk9",
    linkedin: "https://www.linkedin.com/in/connor-florczyk/",
  },
  {
    name: "Jackie Schmitz",
    photo: "jackie-schmitz",
    role: "43rd Ward · Personalization",
    github: "jackieschmitz",
    linkedin: "https://www.linkedin.com/in/jaclyn-s-7928a4134",
  },
  {
    name: "Sebastian Krzysiak",
    photo: "sebastian-krzysiak",
    role: "Chicagoland · Software engineer",
    github: "sebastiankrzysiak",
    linkedin: "https://www.linkedin.com/in/sebastiankrzysiak",
  },
];

function About() {
  return (
    <main>
      <section className={styles.hero}>
        <div className={classNames("centeredContainer", styles.heroInner)}>
          <Logo size={112} />
          <p className={styles.wordmark}>Ward Wise</p>
          <h1>A clearer view of every ward.</h1>
          <p className={styles.intro}>
            Ward Wise turns Chicago's open data into measures of neighborhood
            wellbeing that anyone can explore, weight and compare. Volunteers
            build it at{" "}
            <a href="https://chihacknight.org/" rel="noopener">
              Chi Hack Night
            </a>
            .
          </p>
        </div>
      </section>

      <section className={styles.section}>
        <ul className={classNames("centeredContainer", styles.principles)}>
          {PRINCIPLES.map((principle) => (
            <li key={principle.title} className={styles.principle}>
              <h2 className={styles.principleTitle}>{principle.title}</h2>
              <p>{principle.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={classNames(styles.section, styles.filled)}>
        <div className={classNames("centeredContainer", styles.split)}>
          <SectionHeader
            tag="Our goal"
            title="A measure nominated from every ward."
          >
            <p>
              The best measures come from the people who live with them.
              Nominate one, and your ward gets the credit on the map.
            </p>
            {/* Plain href links: these pages aren't ported to React yet, so there's no route to <Link> to. */}
            <Button href="/suggest-metric">Nominate a measure</Button>
          </SectionHeader>
          {/* TODO: replace with the ward nominations grid once /api is reachable in local dev. */}
          <div className={styles.card}>
            <p className={styles.placeholder}>
              Ward nominations will show here.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={classNames("centeredContainer", styles.stackLarge)}>
          <div className={styles.split}>
            <SectionHeader
              tag="Where it started · 2024"
              title="First, the menu money."
            >
              <p>
                Ward Wise began as a Chi Hack Night breakout group built around
                participatory budgeting. Every year each alder gets $1.5 million
                in "menu money" for neighborhood infrastructure such as
                sidewalks, street resurfacing and bike lanes. The first Ward
                Wise showed how every ward spent it, and how residents could
                have a say.
              </p>
              <p>
                Sean MacMullan presented that version at Chi Hack Night on May
                28, 2024. Menu money is still part of the site, and
                participatory budgeting is one of the measures in the catalog.
              </p>
              <div className={styles.links}>
                <a href="https://www.wardwisechicago.org/" rel="noopener">
                  Visit the original Ward Wise
                </a>
                <a href="/menu">Explore menu money today</a>
              </div>
            </SectionHeader>
            <a
              className={styles.video}
              href="https://www.youtube.com/watch?v=Ir6j1WLeUhY"
              rel="noopener"
            >
              <span className={styles.videoFrame}>
                <img
                  src="https://i.ytimg.com/vi/Ir6j1WLeUhY/hq720.jpg"
                  alt=""
                  loading="lazy"
                  width="1280"
                  height="720"
                />
                <span className={styles.videoPlay} aria-hidden="true" />
              </span>
              <strong>
                Ward Wise: Neighborhood Infrastructure Spending in Chicago
              </strong>
              <span className={styles.videoMeta}>
                Chi Hack Night #591 · May 28, 2024 · Watch on YouTube
              </span>
            </a>
          </div>

          <SectionHeader
            tag="Since May 2026"
            title="Refreshed, and still growing."
            intro="In May 2026 the team expanded Ward Wise to help citizens explore Chicago data more broadly. The refreshed dashboard opened with 20 measures for the Bean's 20th birthday and has added more every month since."
          />
          {/* TODO: replace with the metric-growth chart once /api is reachable in local dev. */}
          <div className={styles.card}>
            <p className={styles.placeholder}>
              Metric growth chart will show here.
            </p>
          </div>
        </div>
      </section>

      <section className={classNames(styles.section, styles.filled)}>
        <div className={classNames("centeredContainer", styles.stackLarge)}>
          <SectionHeader
            tag="Visual signifiers"
            title="Put your area on the map."
            intro="Every ward, neighborhood and small area shows a photo of a real place inside it, with its source and credit."
          />
          {/* TODO: replace with 4 area photos (rotate daily) once /api is reachable in local dev. */}
          <div className={styles.card}>
            <p className={styles.placeholder}>Area photos will show here.</p>
          </div>
          <div className={styles.actions}>
            <Button href="/suggest-photo">Submit a photo</Button>
            <a href="/signifiers">See every photo and its credit</a>
          </div>
        </div>
      </section>

      <section className={classNames(styles.section, styles.filled)}>
        <div className={classNames("centeredContainer", styles.stackLarge)}>
          <SectionHeader
            tag="Who builds it"
            title="The team."
            intro="Volunteers who met at Chi Hack Night, each from a different neighborhood."
          />
          <ul className={styles.team}>
            {TEAM.map((person) => (
              <TeamCard key={person.name} {...person} />
            ))}
          </ul>
        </div>
      </section>

      <section id="get-involved" className={styles.section}>
        <div className={classNames("centeredContainer", styles.heroInner)}>
          <h2>Get involved.</h2>
          <p className={styles.intro}>
            Nominate a measure, advise on an idea, or build one. No code needed
            for most of it.
          </p>
          <Button href="/get-involved">Ways to help</Button>
        </div>
      </section>
    </main>
  );
}
