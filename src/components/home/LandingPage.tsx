import Image from "next/image";
import Link from "next/link";
import styles from "./LandingPage.module.css";

const videos = [
  [
    "-3nwwH9PgHA",
    "Who gets the grapes?",
    "OAuth 2.0 explainer",
    "I use grapes to show who can grant access and what an app is allowed to do.",
  ],
  [
    "wYrzc4AWCzw",
    "OpenID Connect — The Fruit Analogy",
    "Concept storytelling",
    "Turning authentication standards into a story people can remember and reuse.",
  ],
  [
    "sfUjJx6yRAI",
    "Authorize Your Apps with OAuth 2.0",
    "Live collaboration",
    "A hands-on Postman live stream built for developers who learn by doing.",
  ],
  [
    "T0F5hqXxGOk",
    "Ping Identity + Postman API Network",
    "Product tutorial",
    "A collaborative guide to publishing an API and improving the developer journey.",
  ],
  [
    "PeZ-Fz_soFs",
    "The Great Developer Race",
    "Creative campaign",
    "What if shipping an app were a competitive sport? I turned a developer deadline into a race.",
  ],
];

export default function LandingPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroGlow} />
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>
            <span /> Anthony Dombrowski
          </p>
          <h1>
            Developer
            <br />
            <em>Experience</em>
          </h1>
          <p className={styles.intro}>
            I’ve worked in product management, engineering, developer advocacy, and developer
            relations. In each role, I’ve been curious about where developers get stuck and why.
            I also make videos.
            Sometimes the best way to explain OAuth involves grapes.
          </p>
          <div className={styles.actions}>
            <a
              className={styles.primaryAction}
              href="#work"
            >
              How I think about product <span>↘</span>
            </a>
            <a
              className={styles.secondaryAction}
              href="https://www.linkedin.com/in/akdombrowski"
              target="_blank"
              rel="noreferrer"
            >
              Connect on LinkedIn ↗
            </a>
          </div>
        </div>
        <div className={styles.portraitWrap}>
          <div className={styles.portraitFrame}>
            <Image
              src="/profileR.jpg"
              alt="Anthony Dombrowski"
              fill
              priority
              sizes="(max-width: 800px) 90vw, 42vw"
              className={styles.portrait}
            />
          </div>
          <div className={styles.availability}>
            <i /> Based in Austin, TX
          </div>
        </div>
      </section>

      <section
        className={styles.marquee}
        aria-label="Areas of expertise"
      >
        <div>
          PRODUCT STRATEGY <b>✦</b> DEVELOPER EXPERIENCE <b>✦</b> PRODUCT ADOPTION <b>✦</b> IDENTITY
          &amp; SECURITY
        </div>
      </section>

      <section
        className={styles.approach}
        id="work"
      >
        <div>
          <p className={styles.kicker}>01 / Product management</p>
          <h2>How I make product decisions</h2>
          <Link
            className={styles.allWork}
            href="/projects/kaptcha-me"
          >
            Explore the kaptcha-me case study <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className={styles.principles}>
          <article>
            <span>01</span>
            <div>
              <h3>Where do users get stuck?</h3>
              <p>
                Take a developer connecting their first app. I want to see the exact step where they
                pause. Is the setup confusing, or are we asking them to make a security decision
                they don&apos;t understand yet?
              </p>
            </div>
          </article>
          <article>
            <span>02</span>
            <div>
              <h3>What should we build first?</h3>
              <p>
                I weigh how often the problem comes up, how much it costs users, and what it takes
                to fix. A better default might save everyone a step. A walkthrough might help when
                the choice really does depend on the app.
              </p>
            </div>
          </article>
          <article>
            <span>03</span>
            <div>
              <h3>How will we know it helped?</h3>
              <p>
                For that first integration, I&apos;d track how many developers reach a successful
                sign-in and how long it takes. Then I&apos;d talk to the people who still got stuck.
              </p>
            </div>
          </article>
        </div>
      </section>
      <section className={styles.feature}>
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.kicker}>02 / Selected videos</p>
            <h2>Teaching with humor</h2>
          </div>
          <p>
            Making a video is one way I test how well I understand a topic. If I can’t explain it
            in plain language, I still have questions.
          </p>
        </div>
        <article className={styles.featuredFilm}>
          <div className={styles.videoFrame}>
            <iframe
              src="https://www.youtube-nocookie.com/embed/fX5U50VGxtg?rel=0"
              title="OAuth 2.0: Implicit, Authorization Code, and PKCE"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
          <div className={styles.featuredCopy}>
            <span className={styles.number}>01</span>
            <p className={styles.videoType}>Featured explainer</p>
            <h3>OAuth 2.0: Implicit, Authorization Code, and PKCE</h3>
            <p>
              I walk through the implicit and authorization code flows, then show what changes
              when you add PKCE.
            </p>
            <div className={styles.tags}>
              <span>OAuth 2.0</span>
              <span>PKCE</span>
            </div>
          </div>
        </article>
        <div className={styles.videoGrid}>
          {videos.map(([id, title, type, description], i) => (
            <a
              className={styles.videoCard}
              href={`https://www.youtube.com/watch?v=${id}`}
              target="_blank"
              rel="noreferrer"
              key={id}
            >
              <div className={styles.thumbnail}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
                  alt=""
                  loading="lazy"
                />
                <span className={styles.play}>▶</span>
                <span className={styles.cardNumber}>{String(i + 2).padStart(2, "0")}</span>
              </div>
              <p className={styles.videoType}>{type}</p>
              <h3>{title}</h3>
              <p className={styles.cardDescription}>{description}</p>
            </a>
          ))}
        </div>
        <Link
          className={styles.allWork}
          href="/videos"
        >
          View the complete video library <span>→</span>
        </Link>
      </section>

      <section className={styles.contact}>
        <p className={styles.kicker}>03 / Let&apos;s talk</p>
        <h2>
          What are you<br />
          <em>building?</em>
        </h2>
        <p>
          I’d love to hear who you’re building it for and what you’ve learned from them so far.
        </p>
        <a
          href="https://www.linkedin.com/in/akdombrowski"
          target="_blank"
          rel="noreferrer"
        >
          Start a conversation <span>↗</span>
        </a>
      </section>
      <footer className={styles.footer}>
        <strong>Anthony Dombrowski</strong>
        <span>Austin, TX</span>
        <div>
          <a href="https://github.com/akdombrowski">GitHub</a>
          <a href="https://www.linkedin.com/in/akdombrowski">LinkedIn</a>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </main>
  );
}
