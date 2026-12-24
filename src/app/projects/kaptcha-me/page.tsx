import type { Metadata } from "next";
import GitHub from "@mui/icons-material/GitHub";
import NorthEast from "@mui/icons-material/NorthEast";
import Demo from "./Demo";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "kaptcha-me · Anthony Dombrowski",
  description:
    "Can a CAPTCHA be easy for people and hard for bots? Try a visual challenge and explore the trade-offs behind kaptcha-me.",
  alternates: { canonical: "https://akdombrowski.com/projects/kaptcha-me" },
};

const origin = new URL(process.env.KAPTCHA_ME_ORIGIN || "https://kaptcha-me.vercel.app").origin;

export default function KaptchaMe() {
  return (
    <main className={styles.page}>
      <div className={styles.wrap}>
        <header className={styles.hero}>
          <div>
            <div className={styles.label}>Developer experience · Product case study</div>
            <h1>
              kaptcha-<em>me</em>
            </h1>
            <p>
              Could a CAPTCHA feel less like a chore? I designed and built a prototype that turns a
              grid of image selections into one decision. Of all the versions of me racing across
              the screen, which one is the real me?
            </p>
            <div className={styles.actions}>
              <a
                href={origin + "/"}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open full app <NorthEast fontSize="small" />
              </a>
              <a
                href="https://github.com/akdombrowski/kaptcha-me"
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitHub fontSize="small" /> View source
              </a>
            </div>
          </div>
          <figure className={styles.preview}>
            <Demo
              origin={
                process.env.KAPTCHA_ME_ORIGIN || process.env.VERCEL_ENV === "production"
                  ? origin
                  : undefined
              }
            />
            <figcaption>
              <strong>This simplified demo</strong> doesn’t include all the features and security
              protections of the full app.
            </figcaption>
          </figure>
        </header>
        <section>
          <h2>
            <span>01</span>The problem
          </h2>
          <div>
            <p className={styles.question}>Easy for humans, hard for bots?</p>
            <p>
              I can recognize a bicycle. What I can’t tell you is whether the square with the last
              inch of its back tire counts. Guess wrong and I get to play another round of I Spy
              just to submit a form.
            </p>
            <p>
              For someone trying to sign up, every retry is another reason to leave. For the team
              protecting the form, a completed puzzle is only useful if it helps prevent abuse.
              Better image recognition makes that a harder bargain.
            </p>
            <p>
              As a developer experience PM, I wanted to learn a low-code identity tool by building
              with it. I started with the part the person signing up would experience. Could I make
              the task clearer by asking for just one choice?
            </p>
          </div>
        </section>
        <section>
          <h2>
            <span>02</span>Product decisions
          </h2>
          <div>
            <h3>Give players one decision</h3>
            <p>
              I call the idea “Many Me’s.” Players choose from five themes and pick one photo from a
              moving group. A single click ends the round with immediate feedback. That removes the
              question of whether you’ve selected every matching square. It introduces a new one.
              Can you catch the target?
            </p>
            <h3>Make the trade-off visible</h3>
            <p>
              I built three difficulty levels with 3, 9 or 20 characters. Moving from Easy to Hard
              cuts the chance of a correct random guess from 1 in 3 to 1 in 20. It also makes each
              target smaller and harder to track. Those odds describe a blind guess. They tell us
              little about how well the challenge stops automation.
            </p>
            <h3>Cut the wait before the race</h3>
            <p>
              A one-click challenge still feels slow if it takes too long to start. My original
              algorithm for shuffling the photos was slow, so I rewrote it. The new version shuffled
              the photos several times faster.
            </p>
            <p>
              Image loading posed a different problem. If the right photo loads late, the player
              could miss it entirely. I changed the countdown to wait for every image. That can
              leave a player waiting, so I added a retry after 15 seconds and recorded load times in
              the browser to help diagnose delays.
            </p>
            <h3>Make answers hard to reuse</h3>
            <p>
              I made eight variations of each racing image to make simple image matching less
              reliable. The app also shuffles starting positions and speeds. Even when a photo
              reappears, its previous code won’t work. A bot can still guess correctly, so
              kaptcha-me remains an experiment.
            </p>
          </div>
        </section>
        <section>
          <h2>
            <span>03</span>What I’d test next
          </h2>
          <div>
            <p className={styles.question}>Would I put this in a sign-up flow?</p>
            <p>
              I’d keep it opt-in for now. Playing a race by choice is different from having to win
              one to open an account. I’d prioritize an accessible way to complete the task without
              seeing or tracking moving images before building an API for other developers.
            </p>
            <h3>Compare the whole sign-up experience</h3>
            <p>
              In a usability study, I’d randomly assign participants to the same sign-up task with
              either an image grid or kaptcha-me. The main measure would be the share who finish
              sign-up without help. I’d also compare time to finish, retries and where people give
              up, including for people using keyboards and screen readers.
            </p>
            <h3>Decide whether to proceed</h3>
            <p>
              If motion causes people to miss a choice they’ve already identified, I’d test a
              stationary version. I’d only consider a pilot if more people can finish, accessibility
              testing finds no blocking issues and a separate security evaluation shows no increase
              in automated submissions getting through.
            </p>
          </div>
        </section>
        <section>
          <h2>
            <span>04</span>Technical architecture
          </h2>
          <div>
            <p>
              The server sets the answer, checks each submission and limits how often a player can
              create or verify challenges.
            </p>
            <h3>Generate a round</h3>
            <p>
              A Next.js server action shuffles the photos and positions, then assigns each option a
              fresh random code. It sends the options to React without marking the answer.
            </p>
            <h3>Start the race</h3>
            <p>
              An HTTP-only cookie identifies the session. Upstash Redis stores a keyed hash of the
              answer tied to that session for five minutes. Once the images load, Motion animates
              the racers at different speeds.
            </p>
            <h3>Check one choice</h3>
            <p>
              React submits the selected code. The server reads and deletes the Redis record in one
              operation, then compares the hash of the submitted code with the stored hash. Win or
              lose, the next attempt needs a fresh round.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
