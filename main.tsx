import { createRoot } from "react-dom/client";
import { useState } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  Download,
  Menu,
  X,
  Layers,
  Monitor,
  Database,
  ClipboardCheck,
  MapPin,
  Plus,
} from "lucide-react";
import { Stack } from "./Stack";
import { cases } from "./cases";
import reports from "./reports.json";
import "@fontsource-variable/manrope";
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
        <section className="hero grid md:grid-cols-[56%_44%] items-center">
          <div>
            <div className="eyebrow flex items-center gap-3">
              <i /> Available for opportunities
            </div>
            <h1>
              Mostafa
              <br />
              Mamdouh<span>.</span>
            </h1>
            <h2>Senior Software QA Engineer</h2>
            <p>
              I test web, mobile and API workflows, from exploratory sessions to
              automated regression suites in Java and TypeScript.
            </p>
            <div className="flex gap-3 flex-wrap">
              <a className="btn primary" href="#projects">
                View projects <ArrowDown size={17} />
              </a>
              {cv}
            </div>
          </div>
          <div className="art">
            <Stack />
          </div>
        </section>
        <div className="stats grid grid-cols-2 md:grid-cols-4">
          {[
            ["5+", "Years in manual QA"],
            ["3+", "Years in automation"],
            ["1+", "Years using REST Assured"],
            ["Egypt", "Open to remote work"],
          ].map(([n, t]) => (
            <div key={t}>
              <b>
                {n === "Egypt" && <MapPin />}
                {n}
              </b>
              {t}
            </div>
          ))}
        </div>
        <section id="about">
          <h2>About me</h2>
          <div className="grid md:grid-cols-2 gap-10">
            <div>
              <p>
                At PetroApp, I plan end-to-end tests, build automation and work
                with developers and product owners to investigate defects. I’ve
                also taught test design and bug reporting.
              </p>
              <h3>Technical skills</h3>
              {[
                "Selenium · Java · Appium · Playwright · TypeScript",
                "REST Assured · Postman · SQL · k6",
                "TestNG · Maven · Allure · GitHub · Jenkins · CI/CD",
                "Agile · Jira · Smoke · Regression · Integration · UAT",
              ].map((x) => (
                <p key={x}>{x}</p>
              ))}
            </div>
            <div>
              <h3>Professional experience</h3>
              {[
                ["PetroApp", "Software QA Engineer", "Oct 2022 – Present"],
                ["Flowtechtics", "Software QA Engineer", "Feb – Nov 2022"],
                ["Nezam", "QA Instructor and Mentor", "Jan 2022 – May 2023"],
              ].map(([c, r, d]) => (
                <article key={c}>
                  <strong>{c}</strong>
                  <p>
                    {r} · {d}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="projects">
          <h2>Automation & manual testing</h2>
          <div className="grid md:grid-cols-2 gap-5">
            {reports.map((r, i) => {
              const Icon = [Layers, Monitor, Database, ClipboardCheck][i];
              return (
                <article key={r.name}>
                  <Icon color="#53e2c5" />
                  <h3>{r.name}</h3>
                  <p>{r.description}</p>
                  <details>
                    <summary>
                      Architecture & execution <Plus />
                    </summary>
                    <p>{r.arch}</p>
                    <code>{r.command}</code>
                    <a href={"./" + i + ".png"}>
                      <img
                        loading="lazy"
                        alt={r.name + " evidence"}
                        src={"./" + i + ".png"}
                      />
                    </a>
                  </details>
                  <div className="flex gap-5 mt-5">
                    <a href={"./" + i + ".html"}>Test report ↗</a>
                    <a href={"./" + r.repo + ".zip"} download>
                      Source ↓
                    </a>
                    {r.live && <a href={gh + "/" + r.repo}>GitHub ↗</a>}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
        <section id="case-studies">
          <h2>QA case studies</h2>
          <p>
            Demonstration scenarios using public demos and hypothetical systems.
            No employer incidents or customer data.
          </p>
          {cases.map(([title, ...body]) => (
            <details key={title}>
              <summary>
                {title}
                <Plus />
              </summary>
              {body.map((x, i) => (
                <p key={x}>
                  <strong>
                    {
                      [
                        "Problem and impact",
                        "Investigation",
                        "Test strategy",
                        "Implementation",
                        "Validation",
                        "Lesson",
                      ][i]
                    }
                  </strong>{" "}
                  {x}
                </p>
              ))}
            </details>
          ))}
        </section>
        <section id="reports">
          <h2>Test reports</h2>
          <p>
            GitHub Actions ran Chromium, Firefox and WebKit.{" "}
            <a
              href={
                gh + "/playwright-automation-framework/actions/runs/50307427096"
              }
            >
              15 passed, 3 skipped in 24.8s ↗
            </a>
          </p>
          <p>
            {total} executed · {passed} passed · {total - passed} failed ·{" "}
            {reports.reduce((a, r) => a + r.skip, 0)} skipped ·{" "}
            {((passed / total) * 100).toFixed(1)}% passed
          </p>
          <p>
            Latest local runs per suite, including overlapping checks. Follow
            each workflow for current CI status.
          </p>
          {reports.map((r, i) => (
            <article key={r.repo}>
              <a href={"./" + i + ".html"}>{r.name} ↗</a>
              <p>
                {r.pass} passed · {r.fail} failed · {r.skip} skipped ·{" "}
                {r.seconds}s · {r.date}
              </p>
              {r.coverage}
              <div className="mt-3">
                <a href={gh + "/" + r.repo + "/actions"}>CI runs ↗</a>
              </div>
            </article>
          ))}
        </section>
        <section id="contact">
          <h2>Get in touch</h2>
          <p>
            Open to senior QA and SDET roles in Egypt, the Gulf and remote teams
            worldwide.
          </p>
          <div className="flex flex-wrap gap-6 items-center">
            <a href="mailto:mostafamamdou675@gmail.com">
              mostafamamdou675@gmail.com
            </a>
            <a href="tel:+201100430524">+20 1100 430 524</a>
            <a href={gh}>GitHub ↗</a>
            <a href="https://www.linkedin.com/in/mostafa-mamdouhh">
              LinkedIn ↗
            </a>
            {cv}
          </div>
        </section>
      </main>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
