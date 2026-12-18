import { createRoot } from "react-dom/client";
import { useState } from "react";
import { ArrowUpRight, ArrowDown, Download, Menu, X, Plus } from "lucide-react";
import { CheckoutNote } from "./CheckoutNote";
import { cases } from "./cases";
import reports from "./reports.json";
import "@fontsource-variable/manrope";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/caveat";
import "./style.css";
const gh = "https://github.com/mostafa-mammdouh";
const links = ["About", "Projects", "Case studies", "Reports"];
const anchor = (x: string) => "#" + x.toLowerCase().replace(" ", "-");
const cv = (
  <a className="btn" download href="./Mostafa-Mamdouh.pdf">
    <Download size={17} /> Download CV
  </a>
);
function App() {
  const [open, set] = useState(false);
  const total = reports.reduce((a, r) => a + r.pass + r.fail, 0),
    passed = reports.reduce((a, r) => a + r.pass, 0);
  return (
    <>
      <header>
        <div className="wrap flex items-center justify-between">
          <a
            className="brand"
            href="#top"
            aria-label="MM. Mostafa Mamdouh home"
          >
            MM<span>.</span>
          </a>
          <nav className={open ? "show" : ""}>
            {links.map((x) => (
              <a key={x} href={anchor(x)} onClick={() => set(false)}>
                {x}
              </a>
            ))}
          </nav>
          <div className="flex gap-4 items-center">
            <a className="btn small" href="#contact" onClick={() => set(false)}>
              Get in touch <ArrowUpRight size={16} />
            </a>
            <button
              aria-label="Menu"
              aria-expanded={open}
              className="md:hidden"
              onClick={() => set(!open)}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main id="top" className="wrap">
        <section className="hero">
          <div>
            <div className="kicker">Senior Software QA Engineer</div>
            <h1>
              Mostafa
              <br />
              Mamdouh
            </h1>
            <p>
              I’m based in Alexandria, Egypt, and I work remotely with PetroApp.
              I test web and Android apps, write API tests and help the team
              decide when a release is ready.
            </p>
            <div className="flex gap-3 flex-wrap">
              <a className="btn primary" href="#projects">
                See my work <ArrowDown size={17} />
              </a>
              {cv}
            </div>
          </div>
          <CheckoutNote />
        </section>
        <section id="about" className="split">
          <div>
            <h2>About me</h2>
            <p>
              I’ve spent over five years testing software, including more than
              three years writing automated tests. I still start with a manual
              check when I’m trying to understand how a feature behaves.
            </p>
            <p>
              I’ve also taught software testing. One of the things I worked on
              with students was how to describe a bug clearly enough for someone
              else to reproduce it.
            </p>
            <details>
              <summary>
                Tools I use <Plus />
              </summary>
              <dl className="skills">
                {[
                  [
                    "Web and Android",
                    "Selenium with Java, Playwright with Java and TypeScript, Appium",
                  ],
                  [
                    "APIs and data",
                    "REST Assured (1+ year), Postman, SQL and k6",
                  ],
                  [
                    "Builds and reporting",
                    "TestNG, Maven, Allure, Git, GitHub, Jenkins and Jira",
                  ],
                ].map(([area, tools]) => (
                  <div key={area}>
                    <dt>{area}</dt>
                    <dd>{tools}</dd>
                  </div>
                ))}
              </dl>
            </details>
          </div>
          <div>
            <h2>Experience</h2>
            {[
              [
                "PetroApp",
                "Software QA Engineer",
                "Oct 2022 – present",
                "I built a Selenium framework in Java and helped move UI tests to Playwright. I also maintain Android tests in Appium and automate API checks with REST Assured.",
              ],
              [
                "Flowtechtics",
                "Software QA Engineer",
                "Feb – Nov 2022",
                "I tested web apps across browsers and used Postman to check the structure and content of API responses.",
              ],
              [
                "Nezam",
                "QA Instructor and Mentor, part time",
                "Jan 2022 – May 2023",
                "I taught the ISTQB Foundation syllabus and mentored students as they designed test cases and wrote bug reports.",
              ],
            ].map(([company, title, when, story]) => (
              <article className="role" key={company}>
                <div className="line">
                  <h3>{company}</h3>
                  <span>{when}</span>
                </div>
                <strong>{title}</strong>
                <p>{story}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="projects">
          <h2>Selected projects</h2>
          <p>
            These are public demo apps. You can run the tests yourself or open a
            report to see what happened.
          </p>
          <div className="projects">
            {reports.map((r, i) => (
              <article className="project" key={r.repo}>
                <h3>{r.name}</h3>
                <p>{r.description}</p>
                <details>
                  <summary>
                    How it works and how to run it <Plus />
                  </summary>
                  <p>{r.arch}</p>
                  <code>{r.command}</code>
                  <a href={"./" + i + ".png"}>
                    <img
                      loading="lazy"
                      alt={
                        [
                          "Completed SauceDemo purchase",
                          "Search results for Blue Top",
                          "Six passing booking API checks",
                          "SauceDemo order review before purchase",
                        ][i]
                      }
                      src={"./" + i + ".png"}
                    />
                  </a>
                  <a href={"./" + r.repo + ".zip"} download>
                    Download source (.zip)
                  </a>
                </details>
                <div className="actions">
                  {r.live && <a href={gh + "/" + r.repo}>GitHub ↗</a>}
                  <a href={"./" + i + ".html"}>Test report ↗</a>
                  {i === 3 && (
                    <a href={gh + "/" + r.repo + "/blob/main/QA.md"}>
                      Test plan ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="case-studies">
          <h2>Case studies</h2>
          <article id="checkout" className="split story">
            <div>
              <div className="kicker">SauceDemo · Check 47</div>
              <h3>The total was right. Why was the page title wrong?</h3>
              <a href="./3.html">See all 55 checks ↗</a>
            </div>
            <div>
              <p>
                After the script clicked Continue, the test expected “Checkout:
                Overview” but read “Checkout: Your Information.” That was the
                previous screen.
              </p>
              <p>
                The clue was in the next few checks. They found the backpack,
                the $2.40 tax and the $32.39 total. So the order had reached the
                review screen. The test had read the title too soon.
              </p>
              <p>
                Before reading the title, the test now waits for the Finish
                button, which only appears on the review screen.
              </p>
              <pre>
                <code>await el("finish").waitFor()</code>
              </pre>
              <p>
                All 55 checks passed on the next run. I kept the original title
                check so a wrong heading would still fail the test.
              </p>
              <a href={gh + "/manual-testing-portfolio/blob/main/replay.cjs"}>
                Read the replay script ↗
              </a>
            </div>
          </article>
          <div className="split more">
            <div>
              <h3>More testing decisions</h3>
              <p>
                The first three are hypothetical scenarios. The last one comes
                from the Java project above.
              </p>
            </div>
            <div>
              {cases.map(({ title, paragraphs }) => (
                <details key={title}>
                  <summary>
                    {title}
                    <Plus />
                  </summary>
                  {paragraphs.map((x) => (
                    <p key={x}>{x}</p>
                  ))}
                </details>
              ))}
            </div>
          </div>
        </section>
        <section id="reports">
          <h2>Test reports</h2>
          <p>
            These local runs include {total} executed checks. {passed} passed,{" "}
            {total - passed} failed and{" "}
            {reports.reduce((a, r) => a + r.skip, 0)} were skipped. The pass
            rate was {((passed / total) * 100).toFixed(0)}% for the checks that
            ran. The two Java suites share booking tests.
          </p>
          <div className="runs">
            {reports.map((r, i) => (
              <article key={r.repo}>
                <div>
                  <a href={"./" + i + ".html"}>{r.name} ↗</a>
                  <p>{r.coverage}</p>
                </div>
                <div>
                  <strong>
                    {r.pass} passed · {r.fail} failed · {r.skip} skipped
                  </strong>
                  <p>
                    {r.seconds}s · {r.date}
                  </p>
                </div>
                <a href={gh + "/" + r.repo + "/actions"}>CI history ↗</a>
              </article>
            ))}
          </div>
          <p>
            Firefox crashed locally, so I checked the full Playwright run on
            GitHub Actions. Across Chromium, Firefox and WebKit,{" "}
            <a
              href={
                gh + "/playwright-automation-framework/actions/runs/50307720101"
              }
            >
              15 checks passed and 3 were skipped
            </a>
            . The skipped checks need a signed-in account.
          </p>
          <p>
            The booking tests ran locally with a demo login. Without that login,
            GitHub Actions skips the three price cases in each Java suite.
          </p>
        </section>
        <section id="contact" className="split">
          <div>
            <h2>Get in touch</h2>
            <p>
              I’m open to senior QA and SDET roles in Egypt, the Gulf and remote
              teams worldwide. If you’re hiring, I’d love to hear what your team
              is building.
            </p>
          </div>
          <div>
            <a className="email" href="mailto:mostafamamdou675@gmail.com">
              mostafamamdou675@gmail.com
            </a>
            <div className="actions">
              <a href="tel:+201100430524">+20 1100 430 524</a>
              <a href={gh}>GitHub ↗</a>
              <a href="https://www.linkedin.com/in/mostafa-mamdouhh">
                LinkedIn ↗
              </a>
            </div>
            {cv}
          </div>
        </section>
      </main>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
