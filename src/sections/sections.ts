import {
  profile,
  projects,
  skills,
  experience,
  education,
  achievements,
} from "../data/content";

const esc = (s: string) =>
  s.replace(/[&<>"]/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] as string,
  );

function projectCard(p: (typeof projects)[number]) {
  const tags = p.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("");
  const live = p.live
    ? `<a href="${esc(p.live)}" target="_blank" rel="noopener">Live ↗</a>`
    : "";
  return `
    <article class="card reveal">
      <h3>${esc(p.name)}</h3>
      <p>${esc(p.blurb)}</p>
      <div class="tags">${tags}</div>
      <div class="card-links">
        <a href="${esc(p.github)}" target="_blank" rel="noopener">GitHub ↗</a>
        ${live}
      </div>
    </article>`;
}

function skillGroup(g: (typeof skills)[number]) {
  const items = g.items.map((i) => `<span class="tag">${esc(i)}</span>`).join("");
  return `
    <div class="skill-group reveal">
      <h4>${esc(g.label)}</h4>
      <div class="tags">${items}</div>
    </div>`;
}

function expItem(e: (typeof experience)[number]) {
  const points = e.points.map((p) => `<li>${esc(p)}</li>`).join("");
  return `
    <div class="exp reveal">
      <h3>${esc(e.role)}</h3>
      <div><span class="company">${esc(e.company)}</span> · <span class="period">${esc(e.period)}</span></div>
      <ul>${points}</ul>
    </div>`;
}

export function renderSections(): string {
  const resumeBtn = profile.resumeUrl
    ? `<a class="btn" href="${esc(profile.resumeUrl)}" download target="_blank" rel="noopener">Résumé ↓</a>`
    : "";

  const socials = [
    profile.links.github && `<a href="${esc(profile.links.github)}" target="_blank" rel="noopener">GitHub</a>`,
    profile.links.linkedin && `<a href="${esc(profile.links.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`,
    profile.links.leetcode && `<a href="${esc(profile.links.leetcode)}" target="_blank" rel="noopener">LeetCode</a>`,
    profile.links.twitter && `<a href="${esc(profile.links.twitter)}" target="_blank" rel="noopener">Twitter</a>`,
    profile.links.website && `<a href="${esc(profile.links.website)}" target="_blank" rel="noopener">Website</a>`,
  ]
    .filter(Boolean)
    .join("");

  const eduItems = education
    .map(
      (e) => `
      <div class="exp reveal">
        <h3>${esc(e.school)}</h3>
        <div><span class="company">${esc(e.degree)}</span></div>
        <div class="period">${esc(e.period)}</div>
      </div>`,
    )
    .join("");

  const achItems = achievements
    .map((a) => `<li>${esc(a)}</li>`)
    .join("");

  return `
  <main>
    <section class="section" id="about">
      <p class="section-label">whoami</p>
      <h2>${esc(profile.name)}</h2>
      <p class="about-bio reveal">${esc(profile.bio)}</p>
      <p class="about-meta reveal">${esc(profile.role)} · ${esc(profile.location)}</p>
      <nav class="nav-btns reveal">
        <a class="btn ghost" href="#projects">Projects</a>
        <a class="btn ghost" href="#skills">Skills</a>
        <a class="btn ghost" href="#experience">Experience</a>
        <a class="btn ghost" href="#education">Education</a>
        <a class="btn ghost" href="#contact">Contact</a>
        ${resumeBtn}
      </nav>
    </section>

    <section class="section" id="projects">
      <p class="section-label">projects</p>
      <h2>Things I've built</h2>
      <div class="grid">
        ${projects.map(projectCard).join("")}
      </div>
    </section>

    <section class="section" id="skills">
      <p class="section-label">stack</p>
      <h2>Skills &amp; tools</h2>
      <div class="skills-wrap">
        ${skills.map(skillGroup).join("")}
      </div>
    </section>

    <section class="section" id="experience">
      <p class="section-label">experience</p>
      <h2>Where I've worked</h2>
      <div class="timeline">
        ${experience.map(expItem).join("")}
      </div>
    </section>

    <section class="section" id="education">
      <p class="section-label">background</p>
      <h2>Education &amp; achievements</h2>
      <div class="timeline">
        ${eduItems}
      </div>
      <ul class="ach reveal">${achItems}</ul>
    </section>

    <section class="section contact" id="contact">
      <p class="section-label">contact</p>
      <h2>Let's build something</h2>
      <a class="email reveal" href="mailto:${esc(profile.email)}">${esc(profile.email)}</a>
      <div class="socials reveal">${socials}</div>
    </section>

    <footer>
      © ${new Date().getFullYear()} ${esc(profile.name)} · built with a little game and a lot of coffee
    </footer>
  </main>`;
}
