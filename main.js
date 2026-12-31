import "@fontsource-variable/inter/index.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
const roles = [
  [
    "Sep 2026 – Present",
    "Research Intern",
    "SRM IST · Undergraduate Research Opportunities Programme",
  ],
  [
    "May 2026 – Present",
    "Open Source Contributor",
    "GirlScript Summer of Code · Fixing issues and submitting patches for maintainer review.",
  ],
  [
    "May – Oct 2026",
    "Frontend Developer Intern",
    "BrainMint Consultancy · Built React and React Native features, integrated APIs and checked interfaces against Figma designs.",
  ],
  [
    "Jun – Jul 2026",
    "Enterprise Software Intern",
    "Argit Solutions · Developed ERP features around everyday business workflows.",
  ],
  [
    "Jan – Mar 2026",
    "GenAI Virtual Intern",
    "Edunet Foundation · Studied language models and their applications.",
  ],
  [
    "Dec 2025 – Jan 2026",
    "Machine Learning Intern",
    "Future Interns & axcentra · Compared classifiers for a heart disease prediction model.",
  ],
  [
    "Jun 2025",
    "Full Stack Developer Intern",
    "Infogreen · Cut page load time by 40% with lazy loading and code splitting.",
  ],
];
const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const sections = all("section"),
  names = [
    "Home",
    "Keys",
    "About",
    "Craft",
    "AI",
    "Work",
    "Path",
    "Certs",
    "Contact",
  ];
const skills = [
  [
    [
      "</>",
      "Full-stack development",
      "At BrainMint, I connected React and React Native screens to backend APIs. At Infogreen, I built JWT login and role-based access with Node.js, Express and MongoDB.",
    ],
    [
      "✓",
      "UI/UX design & testing",
      "I compare React and React Native screens with Figma designs, fix layout issues and run UI and regression tests. This portfolio includes keyboard navigation and reduced-motion support.",
    ],
    [
      "⌘",
      "Tools & automation",
      "I use Git, GitHub, Postman, Docker and Python scripts. I’m interested in YAML-based workflows and learning Playwright and Selenium for browser testing.",
    ],
  ],
  [
    [
      "✦",
      "Machine learning",
      "For heart disease prediction, I cleaned the data, selected features and compared classifiers. For transaction fraud, I tracked recall to measure missed cases.",
    ],
    [
      "◎",
      "AI development",
      "I use retrieval-augmented generation (RAG) to answer questions about PDFs. FAISS finds relevant passages and an LLM uses them to generate an answer.",
    ],
    [
      "☁",
      "Cloud deployment",
      "Docker containers on AWS EC2. Certified in AWS Cloud Practitioner, AWS AI Practitioner and Azure AI Fundamentals.",
    ],
  ],
];
const projects = [
  [
    "Fraud Detection System",
    "Python · FastAPI · AWS",
    "I built a model that flagged 94% of fraudulent transactions in testing. I deployed it with Docker on AWS and logged predictions to monitor its behavior.",
    '<small>● &nbsp; Fraud detection / model evaluation</small><b>94%<em> recall</em></b><svg viewBox="0 0 320 100"><path d="M0 95 L18 83 27 86 40 66 56 69 80 49 94 51 109 41 122 55 135 38 145 41 168 24 185 37 198 31 210 35 225 22 238 25 249 12 261 20 286 10 293 13 320 4" fill="none" stroke="#c9fa54" stroke-width="3"/></svg>',
  ],
  [
    "Document Q&A Assistant",
    "FAISS · RAG · LLMs",
    "Ask questions about an uploaded PDF. The assistant searches the document first, then uses matching passages to ground its answers.",
    '<small>✦ &nbsp; Document Q&A</small><b>Ask your PDF.</b><div class="query">What are the key findings? &nbsp; ↑</div>',
  ],
  [
    "Interactive portfolio",
    "UI/UX · Three.js · CSS",
    "This site is a design case study in its own right. A chapter timeline lets visitors skip to the work they care about without scrolling through every 3D scene.",
    '<small>UI/UX &nbsp; / &nbsp; Responsive navigation</small><b>Pick a path.</b><div class="mock-nav"><span>Design</span><span>Code</span><span>AI</span></div>',
  ],
  [
    "Web app performance",
    "React · Node.js · Infogreen",
    "During my full-stack internship, I used lazy loading and code splitting to cut page load time by 40%. I also worked on login and role-based access.",
    '<small>Infogreen &nbsp; / &nbsp; Page load time</small><b>−40%</b><div class="speed-bars">Before<div></div>After<div></div></div>',
  ],
];
const credentials = [
  [
    "Amazon Web Services",
    "AWS Certified Cloud Practitioner",
    "Cloud architecture, security, services and pricing.",
    "Dec 2026 – Dec 2029",
  ],
  [
    "Amazon Web Services",
    "AWS Certified AI Practitioner",
    "Machine learning, generative AI and responsible use of AI on AWS.",
  ],
  [
    "Microsoft",
    "Microsoft Certified: Azure AI Fundamentals",
    "AI workloads, computer vision and natural language processing on Azure.",
    "AI-901",
  ],
];
const counts = [
    1,
    1,
    1,
    3,
    3,
    projects.length,
    roles.length,
    credentials.length,
    1,
  ],
  steps = [],
  starts = [];
counts.forEach((count, i) => {
  starts.push(steps.length);
  for (let j = 0; j < count; j++) steps.push({ i, j });
});
$("#track").innerHTML = steps.map(() => "<div></div>").join("");
$(".timeline").innerHTML = names
  .map(
    (n, i) =>
      `<a href="#${sections[i].id}" style="left:${(100 * i) / (names.length - 1)}%">${n}</a>`,
  )
  .join("");
const menu = $("#menu"),
  links = $("nav");
function close(open = false) {
  menu.setAttribute("aria-expanded", open);
  links.hidden = !open;
}
menu.onclick = () => close(links.hidden);
const modal = $("dialog");
const info = {
  2: `<small>UI/UX · Interaction design</small><h2 id="infoTitle">Browsing a 3D portfolio</h2><p>Someone looking for a certification shouldn’t need to watch every animation. The timeline doubles as a set of shortcuts, and the menu gives each section a full label.</p><h3>Small screens</h3><p>On phones, the avatar moves above the text so the two don’t compete for space. Touch controls replace hover effects.</p><h3>Motion and access</h3><p>Arrow keys move between scenes. With reduced motion enabled, transitions become instant and the cursor trail disappears.</p>`,
  3: `<small>Full-stack development · Infogreen</small><h2 id="infoTitle">Loading less upfront</h2><p>Code splitting breaks a large JavaScript bundle into smaller pieces. Lazy loading lets the browser request those pieces when they’re needed.</p><h3>Result</h3><p>These changes reduced page load time by 40% during my internship. I also worked with React, Node.js, Express and MongoDB, deploying with Docker on AWS EC2.</p>`,
  courses: `<small>SRM IST · Chennai · 2024–2028</small><h2 id="infoTitle">Education & coursework</h2><p>B.Tech in Computer Science Engineering, specializing in AI and Machine Learning. CGPA: 8.71/10.</p><h3>Udemy · 2025</h3><ul><li>Mastering DSA using C and C++</li><li>C Programming for College Students</li><li>Beginning C++ Programming</li></ul><h3>NPTEL</h3><ul><li>Fundamentals of OOP</li><li>Programming in Java</li></ul><p>ISTE student member since September 2025.</p><small>Languages</small>Tamil (native) · English (professional) · French (elementary)`,
  0: `<small>Python → FastAPI → Docker → AWS</small><h2 id="infoTitle">Fraud detection</h2><p>I trained a Python model to classify transactions and exposed its predictions through a FastAPI endpoint.</p><h3>Why recall?</h3><p>Missing a fraudulent transaction is costly. A recall of 94% means the model identified 94 out of every 100 actual fraud cases on average in testing. It doesn’t measure false alarms.</p><h3>Deployment</h3><p>I packaged the service with Docker, deployed it on AWS and logged predictions to track the model’s behavior.</p>`,
  1: `<small>PDF → FAISS → Language model</small><h2 id="infoTitle">Document Q&A</h2><p>The goal was to answer questions using an uploaded PDF rather than relying on the model’s memory.</p><h3>Retrieval</h3><p>The assistant searches the document with FAISS to find passages related to the question.</p><h3>Generation</h3><p>Those passages become context for the language model. The quality of the answer depends on whether the search retrieved the right evidence.</p>`,
};
modal.onclick = (e) => {
  if (e.target === modal) modal.close();
};
let current = -1,
  draw = () => {},
  progress = 0;
const reduce = matchMedia("(prefers-reduced-motion:reduce)");
function go(n, instant = false) {
  window.scrollTo({
    top:
      Math.max(0, Math.min(steps.length - 1, n)) * $("#track div").offsetHeight,
    behavior: instant || reduce.matches ? "instant" : "smooth",
  });
}
function route(instant) {
  const i = sections.findIndex((s) => "#" + s.id === location.hash);
  go(starts[Math.max(i, 0)], instant);
}
document.addEventListener("click", (e) => {
  const more = e.target.closest("[data-info]");
  if (more) {
    $("#info").innerHTML = info[more.dataset.info];
    modal.showModal();
    modal.scrollTop = 0;
    return;
  }
  if (!menu.contains(e.target)) close();
  const link = e.target.closest('a[href^="#"]');
  if (link) {
    e.preventDefault();
    history.pushState(null, "", link.hash);
    route(false);
  }
  const step = e.target.closest("[data-step]");
  if (step) go(Number(step.dataset.step));
});
window.onpopstate = () => route(true);
history.scrollRestoration = "manual";
window.onkeydown = (e) => {
  if (modal.open) return;
  if (e.key === "Escape") close();
  if (!links.hidden || e.altKey || e.metaKey) return;
  const d = {
    ArrowRight: 1,
    ArrowDown: 1,
    ArrowLeft: -1,
    ArrowUp: -1,
    Home: -current,
    End: steps.length - current,
  }[e.key];
  if (d !== undefined) {
    e.preventDefault();
    go(current + d);
  }
};
function pager(j, count) {
  return `<div class="pager"><button aria-label="Previous" data-step="${current - 1}">←</button> ${String(j + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")} <button aria-label="Next" data-step="${current + 1}">→</button></div>`;
}
function show(n) {
  const { i, j } = steps[n];
  current = n;
  sections.forEach((s, k) => {
    s.inert = k !== i;
    s.classList.toggle("on", i === k);
  });
  all(".timeline a").forEach((a, k) => a.classList.toggle("active", k === i));
  if (i === 3 || i === 4)
    sections[i].querySelector(".skills").innerHTML = skills[i - 3]
      .map(
        ([icon, title, text], k) =>
          `<button data-step="${starts[i] + k}" aria-expanded="${j === k}"><i>${icon === "</>" ? "&lt;/&gt;" : icon}</i>${title}</button>${k === j ? `<p>${text}</p>` : ""}`,
      )
      .join("");
  if (i === 5) {
    const [title, tags, desc, art] = projects[j];
    $(".details").innerHTML =
      `${pager(j, projects.length)}<small>${tags}</small><h3>${title}</h3><p>${desc}</p><button class="extra" data-info="${j}">How it works ↗</button> &nbsp; <a href="https://github.com/Guna-kannan">GitHub ↗</a>`;
    $(".preview").innerHTML = `<div class="art a${j}">${art}</div>`;
  }
  if (i === 6) {
    const [date, title, desc] = roles[j];
    $(".job").innerHTML =
      `${pager(j, roles.length)}<h3>${title}</h3><small>${date}</small><p>${desc}</p>`;
  }
  if (i === 7) {
    const [issuer, title, scope, meta] = credentials[j];
    $("#credential").innerHTML =
      `${pager(j, credentials.length)}<small>${issuer}</small><h3>${title}</h3><p>${scope}</p>${meta ? `<small>${meta}</small>` : ""}`;
  }
}
function sync() {
  progress = Math.max(
    0,
    Math.min(steps.length - 1, scrollY / $("#track div").offsetHeight),
  );
  const n = Math.round(progress);
  if (current !== n) show(n);
  const f = progress / (steps.length - 1);
  const base = Math.floor(progress),
    chapter = steps[base].i;
  const marker =
    (chapter + (progress - starts[chapter]) / counts[chapter]) /
    (names.length - 1);
  $(".timeline").style.setProperty("--p", `${marker * 100}%`);
  $("output").textContent =
    "00:" +
    String(Math.floor(f * 54)).padStart(2, "0") +
    ":" +
    String(Math.floor(f * 5400) % 100).padStart(2, "0");
  draw(progress);
}
all(".themes button").forEach((b, i) => {
  b.onclick = () => {
    document.body.dataset.theme = i;
    all(".themes button").forEach((a) =>
      a.setAttribute("aria-pressed", a === b),
    );
  };
});
$(".themes button").click();
window.addEventListener("scroll", sync, { passive: true });
window.addEventListener("resize", () => {
  go(current, true);
  sync();
});
route(true);
sync();
const boot = $("#boot");
function ready() {
  if (boot.classList.contains("done")) return;
  boot.classList.add("done");
  setTimeout(() => boot.remove(), 550);
}
setTimeout(ready, 5500);
const sceneReady = import("./stage.js")
  .then(({ stage }) => {
    draw = stage(steps, reduce);
    sync();
  })
  .catch((err) => {
    console.error(err);
    document.body.classList.add("flat");
  });
Promise.all([
  sceneReady,
  document.fonts.ready,
  new Promise((resolve) => setTimeout(resolve, reduce.matches ? 0 : 1050)),
]).then(ready);
import("./pointer.js");
