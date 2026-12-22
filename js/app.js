/* Renders the page from data.js and wires the twin. */
{
  const P = window.PROFILE, KB = window.KB, T = window.Twin;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const cap = (w) => ({ postgres: "PostgreSQL", mysql: "MySQL", gcp: "GCP", php: "PHP", sap: "SAP", csharp: "C#", cplusplus: "C++", dotnet: ".NET", javascript: "JavaScript", typescript: "TypeScript" }[w] || w.charAt(0).toUpperCase() + w.slice(1));
  const index = T.build(KB);

  // ---------- profile ----------
  $("title").textContent = P.title;
  $("focus").textContent = P.focus;
  $("summary").textContent = P.summary;
  $("stackrow").innerHTML = P.stack.map((s) => `<button type="button" class="chip" data-q="Tell me about ${esc(s)}">${esc(s)}</button>`).join("");
  const L = P.links;
  const contact =
    `<a class="btn main" href="mailto:${esc(L.email)}">Email me</a>` +
    `<a class="btn" href="${esc(L.cv)}" target="_blank" rel="noopener">Download CV</a>` +
    `<a class="btn" href="${esc(L.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>` +
    `<a class="btn" href="${esc(L.github)}" target="_blank" rel="noopener">GitHub</a>` +
    `<span class="mail">${esc(L.email)}</span>`;
  $("cta").innerHTML = contact;
  $("cta2").innerHTML = contact;
  $("yr").textContent = new Date().getFullYear();

  $("stats").innerHTML = P.stats.map((s) => `<div class="stat"><b>${esc(s.n)}</b><span>${esc(s.l)}</span></div>`).join("");

  // ---------- career timeline ----------
  const Y0 = 2009.5, Y1 = 2027;
  const pct = (y) => ((y - Y0) / (Y1 - Y0)) * 100;
  const lane = (a, b) => `<div class="lane"><i style="left:${pct(a).toFixed(2)}%;width:${(pct(b) - pct(a)).toFixed(2)}%"></i></div>`;
  const ticks = [2010, 2014, 2018, 2022, 2026];
  $("timeline").innerHTML =
    `<div class="tl" style="cursor:default;min-height:0;padding-block:0" aria-hidden="true"><span></span><div class="axis" style="margin-left:0">${ticks.map((t) => `<span>${t}</span>`).join("")}</div></div>` +
    P.roles.map((r, i) =>
      `<button type="button" class="tl" data-role="${i}" aria-expanded="${i === 0}" aria-controls="roledetail">` +
      `<span class="lab"><b>${esc(r.org)}</b><span>${esc(r.title)} · ${esc(r.when)}</span></span>${lane(r.from, r.to)}</button>`).join("") +
    `<div class="tl study"><span class="lab"><b>University of Manchester</b><span>MSc · 2010 to 2011</span></span>${lane(P.study.from, P.study.to)}</div>`;
  function showRole(i) {
    const r = P.roles[i];
    document.querySelectorAll(".tl[data-role]").forEach((b) => b.setAttribute("aria-expanded", String(b.dataset.role == i)));
    $("roledetail").innerHTML = `<h3>${esc(r.title)}, ${esc(r.org)}</h3><p class="sub">${esc(r.when)} · ${esc(r.place)}</p>` +
      `<p>${esc(r.line)}</p><ul>${r.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>`;
  }
  showRole(0);
  $("timeline").addEventListener("click", (e) => { const b = e.target.closest(".tl[data-role]"); if (b) showRole(+b.dataset.role); });

  // ---------- skills and credentials ----------
  $("skilllist").innerHTML = P.skills.map((g) =>
    `<div><h3>${esc(g.g)}</h3><div class="chips">${g.items.map((s) => `<button type="button" class="chip" data-q="Tell me about ${esc(s)}">${esc(s)}</button>`).join("")}</div></div>`).join("");
  $("certgroups").innerHTML = P.certGroups.map((g) =>
    `<div class="cert"><h3>${esc(g.g)}</h3>${g.items.map((c) => `<p>${esc(c)}</p>`).join("")}</div>`).join("");
  $("edu").innerHTML = P.education.map((c) => `<li>${esc(c)}</li>`).join("");

  // ---------- twin ----------
  const log = $("log");
  $("starters").innerHTML = P.starters.map((q) => `<button type="button" class="chip" data-q="${esc(q)}">${esc(q)}</button>`).join("");

  function add(cls, html) {
    const d = document.createElement("div");
    d.className = "msg " + cls;
    d.innerHTML = html;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }

  function stages(on) {
    document.querySelectorAll(".stage").forEach((s) => s.classList.toggle("on", +s.dataset.s <= on));
  }

  function renderTrace(r) {
    const terms = Object.keys(r.terms);
    $("t0").innerHTML = terms.length
      ? terms.map((t) => `<span class="tok${r.terms[t] < 1 ? " x" : ""}">${esc(t)}</span>`).join("")
      : `<span class="muted">No key words found</span>`;
    $("t1").textContent = `${r.ranked.length} of ${KB.length} cards matched`;
    $("t2").innerHTML = r.ranked.length
      ? r.ranked.slice(0, 3).map((x) => `<span class="tok">${esc(x.c.title)} #${x.before}→#${x.after}</span>`).join("")
      : `<span class="muted">Nothing to rank</span>`;
    $("t3").innerHTML = r.grounded
      ? `<span class="pass">Passed</span>&nbsp;· confidence ${r.confidence}%`
      : `<span>Declined</span>&nbsp;· confidence ${r.confidence}%`;
    const used = r.use.map((u) => u.c.id);
    $("sources").innerHTML = r.ranked.length
      ? r.ranked.slice(0, 4).map((x) => {
          const n = used.indexOf(x.c.id);
          return `<div class="src${n > -1 ? " used" : ""}" id="src-${esc(x.c.id)}"><div class="h"><span>${n > -1 ? `[${n + 1}] ` : ""}${esc(x.c.title)}</span><em>${esc(x.c.from)} · ${x.rel}%</em></div>` +
            `<div class="track"><i class="${n > -1 ? "hot" : ""}" style="width:${x.rel}%"></i></div></div>`;
        }).join("")
      : `<p class="muted">No card in the knowledge base matched this question.</p>`;
  }

  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  let busy = false;

  function askTwin(q) {
    q = String(q || "").trim();
    if (!q || busy) return;
    busy = true;
    add("me", esc(q));
    const r = T.ask(index, q);
    const steps = reduce ? [0] : [0, 180, 360, 540];
    steps.forEach((ms, i) => setTimeout(() => stages(reduce ? 3 : i), ms));
    setTimeout(() => {
      renderTrace(r);
      if (r.grounded) {
        const body = r.use.map((u, i) => `${u.c.answer}<a class="cite" href="#src-${esc(u.c.id)}">[${i + 1}]</a>`).join(" ");
        const meta = `<div class="meta"><span>Confidence ${r.confidence}%</span><span>Source: ${r.use.map((u) => esc(u.c.from)).join(", ")}</span></div>`;
        const gap = r.missing.length ? `<br><br>${esc(r.missing.map(cap).join(" and "))} isn't something my CV covers.` : "";
        add("tw", body + gap + meta);
      } else {
        if (r.isPrivate) {
          add("tw no", `That's one for a direct conversation, not for my twin. Email or LinkedIn below is the best way to ask me.` +
            `<div class="meta"><span>Not answered here</span></div>`);
          busy = false;
          return;
        }
        if (r.missing.length) {
          add("tw no", `${esc(r.missing.map(cap).join(" and "))} isn't in my CV, so I won't claim it. Ask me about my stack to see what I do work with.` +
            `<div class="meta"><span>Declined by the grounding check</span></div>`);
          busy = false;
          return;
        }
        if (r.pending) {
          add("tw no", `Good question. “${esc(r.ranked[0].c.title)}” is something I'd rather discuss in person than have a twin guess at. Email or LinkedIn below is the best way to ask me directly.` +
            `<div class="meta"><span>Not in my CV</span><span>Declined by the grounding check</span></div>`);
          busy = false;
          return;
        }
        const near = r.ranked[0] ? ` The closest card is “${esc(r.ranked[0].c.title)}”, but it isn't a strong enough match.` : "";
        add("tw no", `I don't have that in my CV or public projects, so I won't guess.${near} Try asking about my leadership, architecture work, cloud and data platforms, or career.` +
          `<div class="meta"><span>Confidence ${r.confidence}%</span><span>Declined by the grounding check</span></div>`);
      }
      busy = false;
    }, reduce ? 0 : 640);
  }

  $("askform").addEventListener("submit", (e) => { e.preventDefault(); const i = $("q"); askTwin(i.value); i.value = ""; });
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-q]");
    if (!b) return;
    askTwin(b.dataset.q);
    if (!b.closest(".twin")) document.getElementById("ask").scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  });

  add("tw", "Hi, I'm Abhijeet's twin. Ask me about his leadership, architecture work, platforms or career. I answer only from his CV and public projects, and show my sources.");
}
