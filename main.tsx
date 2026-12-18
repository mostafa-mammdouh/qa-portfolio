import { createRoot } from "react-dom/client";
import { useLayoutEffect, useState } from "react";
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
  useLayoutEffect(() => {
    // A shared fragment can arrive before React has mounted the target.
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
  }, []);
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
          <div className="split tour" id="walkthrough">
            <div>
              <div className="kicker">Video walkthrough · 1 min 11 sec</div>
              <h3>What can a passing test miss?</h3>
              <p>
                Watch a guest cart test run, see how the Java suite checks a
                booking change, and compare two tabs that disagree about the
                same order.
              </p>
              <details>
                <summary>
                  Read the walkthrough <Plus />
                </summary>
                <p>
                  In the Chromium recording, Playwright adds three tops at Rs.
                  500 each and reloads the cart. The test verifies the product,
                  quantity, unit price and Rs. 1500 total.
                </p>
                <p>
                  Selenium removes a bike light before checkout and checks the
                  backpack subtotal of $29.99, tax of $2.40 and total of $32.39.
                  REST Assured adds breakfast to a booking and compares the
                  PATCH response with the expected record and a fresh GET.
                </p>
                <p>
                  On Android, a Pixel Launcher dialog hid the menu. Appium
                  selects Wait for that specific dialog, then verifies Animation
                  and Buttons in the demo app.
                </p>
                <p>
                  In a separate two-tab investigation, one checkout still showed
                  $43.18 ten seconds after removal in another tab. Reloading
                  corrected it to $32.39. No order was submitted. This finding
                  sits outside the 98 passing executions in the recorded
                  reports.
                </p>
              </details>
              <a href="./qa-walkthrough.mp4" className="tour-download" download>
                Download video (MP4) ↓
              </a>
            </div>
            <video
              controls
              muted
              playsInline
              preload="none"
              poster="./portfolio-cover.png"
              width="1600"
              height="900"
              aria-label="QA project walkthrough with on-screen explanations and no audio"
            >
              <source src="./qa-walkthrough.mp4" type="video/mp4" />
            </video>
          </div>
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
                          "Booking API report showing full and partial updates",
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
                    <>
                      <a href={gh + "/" + r.repo + "/blob/main/QA.md"}>
                        Test plan ↗
                      </a>
                      <a href={gh + "/" + r.repo + "/blob/main/EXPLORATION.md"}>
                        Two-tab investigation ↗
                      </a>
                    </>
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
            GitHub Actions ran {total} checks across four projects. The totals
            include the same booking scenarios in both Java suites and a browser
            replay of the manual plan.
          </p>
          <p className="totals">
            <strong>{passed} passed</strong> · {total - passed} failed ·{" "}
            {reports.reduce((sum, r) => sum + r.skip, 0)} skipped ·{" "}
            {((passed / total) * 100).toFixed(0)}% pass rate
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
                    {r.duration} · {r.date}
                  </p>
                </div>
                <a href={r.run} aria-label={r.name + " · CI run ↗"}>
                  CI run ↗
                </a>
              </article>
            ))}
          </div>
          <p>
            Times include job setup. Each report links to the exact commit and
            run so you can check the results against the code.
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
