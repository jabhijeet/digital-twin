/* The twin's engine: a small retrieval pipeline that runs in the browser.
   understand (tokenize + expand) -> retrieve (weighted term scoring) -> rank -> ground-check.
   No model, no network calls: answers are the knowledge-base text, quoted with its source. */
(function (root) {
  var STOP = ("a an the and or of to in on for with at by from is are was were be been am do does did " +
    "what whats which who whom how why when where can could would should will tell me about his him he " +
    "your you yours i my mine it its this that these those there their any some much many has have had " +
    "we us our abhijeet joshi please give more explain describe say know like").split(" ");
  var stop = {}; STOP.forEach(function (w) { stop[w] = 1; });

  // Concept map: a question word pulls in related terms at lower weight.
  var NEAR = {
    lead: "leadership manage team people engineers", manage: "lead leadership team people",
    team: "teams engineers people leadership", teams: "team engineers leadership",
    boss: "lead leadership manage", hire: "talent grow team", hiring: "talent grow team",
    architect: "architecture design authority governance", architecture: "architect design governance strategy",
    design: "architecture authority governance", strategy: "strategic roadmap vision direction",
    roadmap: "strategy roadmaps future state", vision: "strategy roadmap direction",
    modernize: "modernization transformation legacy migration", modernise: "modernization transformation legacy",
    migrate: "migration modernization cloud", legacy: "modernization transformation",
    cloud: "aws cloud foundry terraform", aws: "cloud s3",
    data: "platform pipelines ingestion", pipeline: "data ingestion pipelines",
    streaming: "kafka event driven", events: "event driven kafka", messaging: "kafka event driven",
    derivatives: "otc murex trade lifecycle", trading: "trade fx derivatives", bank: "banking private finance",
    banking: "private bank finance capital markets", finance: "capital markets banking",
    automation: "stp automate straight through", efficiency: "stp automation velocity",
    speed: "velocity release cadence time to production", fast: "velocity release cadence",
    results: "impact outcome deliver", achievements: "recognition impact deliver",
    award: "recognition expert engineer program", code: "hands on coding java",
    technical: "hands on java spring", java: "spring boot hands on", spring: "java spring boot",
    degree: "education university", school: "education university", certified: "certifications",
    ai: "artificial intelligence mit strategy", genai: "ai artificial intelligence", ml: "ai machine learning",
    job: "role current position", work: "role experience current", experience: "career role work",
    career: "experience work background", email: "contact reach", phone: "contact reach call",
    governance: "design authority review standards", standards: "governance engineering",
    resilience: "chaos reliability resilient", testing: "tdd automated testing ci cd", devops: "ci cd automation"
  };

  // Different spellings and job titles that mean the same thing, applied to cards and questions alike.
  var ALIAS = [
    [/trade[\s-]?offs?/g, "tradeoff"], [/\bpostgre(s{1,2})?([\s-]?sql)?\b/g, "postgres"], [/\bmongo([\s-]?db)?\b/g, "mongodb"],
    [/\bhir(e|ing) (him|you|abhijeet)\b/g, "fit"], [/\bk8s\b/g, "kubernetes"], [/\bc#/g, "csharp"], [/\bc\+\+/g, "cplusplus"], [/\.net\b/g, " dotnet"],
    [/\b(node|react|vue|next)\.?js\b/g, "$1"], [/\bgenerative ai\b|\bgen ai\b/g, "genai"],
    [/\bchief technology officer\b|\bchief tech officer\b/g, "cto"], [/\bchief engineer\b/g, "chiefeng"],
    [/\b(svp|vp|vice president|head|director)( of|,)? (engineering|technology)\b|\bengineering (head|director|manager)\b/g, "vpe"],
    [/\b(head|director|vp)( of)? architecture\b|\bchief architect\b/g, "headarch"]
  ];
  // Words too general to pick a card on their own.
  var GENERIC = {}; ("work job role experience use used uses using good fit right strong great best candidate suitable skill person background career " +
    "example time thing way kind made make").split(" ").forEach(function (w) { GENERIC[stem(w)] = 1; });
  // Common technologies. If one is asked about and no card mentions it, the twin says so instead of answering around it.
  var TECH = {}; ("java spring kafka camel postgres mongodb oracle aws terraform azure gcp kubernetes docker openshift python scala kotlin golang rust " +
    "csharp cplusplus dotnet node react angular vue next typescript javascript php ruby swift flutter mysql mariadb cassandra redis dynamodb " +
    "elasticsearch snowflake databricks spark hadoop flink airflow rabbitmq activemq graphql grpc jenkins ansible helm istio " +
    "salesforce sap calypso sybase db2 cobol mainframe quarkus micronaut hibernate tableau").split(" ").forEach(function (w) { TECH[stem(w)] = w; });

  function words(s) {
    s = String(s || "").toLowerCase().replace(/<[^>]+>/g, " ");
    ALIAS.forEach(function (a) { s = s.replace(a[0], a[1]); });
    return s.replace(/[^a-z0-9%+ ]+/g, " ")
      .split(/\s+/).filter(Boolean);
  }
  function stem(w) { return w.length > 3 ? w.replace(w.length > 4 ? /(ing|ed|es|s)$/ : /$^/, "").replace(/e$/, "") : w; }

  function understand(q) {
    var terms = {}, generic = [];
    var asked = words(q).filter(function (w) { return !stop[w] && w.length > 1; });
    asked.forEach(function (w) { if (GENERIC[stem(w)]) generic.push(stem(w)); else terms[stem(w)] = 1; });
    // General words count fully only when the question has nothing more specific.
    var only = !Object.keys(terms).length;
    if (only && (!generic.length || /experience|background|career/i.test(q)) && /\b(who|about|yourself|himself|experience|background|career)\b/i.test(q)) {
      return { profil: 1, summary: 1 };
    }
    if (only && generic.indexOf("fit") > -1) return { cto: 1, vp: 0.3 };
    generic.forEach(function (w) { terms[w] = only ? 1 : 0.3; });
    asked.forEach(function (w) {
      (NEAR[w] ? NEAR[w].split(" ") : []).forEach(function (n) { n = stem(n); if (!terms[n]) terms[n] = 0.5; });
    });
    return terms; // term -> weight (1 = asked, 0.5 = related, 0.3 = general)
  }

  function build(kb) {
    var docs = kb.map(function (c) {
      var f = { k: words(c.keywords).map(stem), t: words(c.pending ? "" : c.title).map(stem), a: words(c.answer).map(stem) };
      return { c: c, f: f };
    });
    var df = {};
    docs.forEach(function (d) {
      var seen = {};
      [].concat(d.f.k, d.f.t, d.f.a).forEach(function (w) { if (!seen[w]) { seen[w] = 1; df[w] = (df[w] || 0) + 1; } });
    });
    return { docs: docs, df: df, n: docs.length };
  }

  var FIELD = { k: 3, t: 2.4, a: 0.8 };
  function count(arr, w) { var n = 0; for (var i = 0; i < arr.length; i++) if (arr[i] === w) n++; return n; }

  function retrieve(index, terms) {
    var out = index.docs.map(function (d) {
      var score = 0, hits = [], asked = 0;
      Object.keys(terms).forEach(function (w) {
        var idf = Math.log(1 + index.n / (1 + (index.df[w] || 0)));
        var s = 0;
        Object.keys(FIELD).forEach(function (f) { var tf = count(d.f[f], w); if (tf) s += FIELD[f] * tf / (tf + 1.5); });
        if (s) { score += s * idf * terms[w]; hits.push(w); if (terms[w] === 1) asked++; }
      });
      return { c: d.c, score: score, hits: hits, asked: asked, strong: hits.some(function (w) { return terms[w] === 1 && (d.f.k.indexOf(w) > -1 || d.f.t.indexOf(w) > -1); }), titleHit: hits.filter(function (w) { return d.f.t.indexOf(w) > -1; }).length };
    });
    return out.filter(function (r) { return r.score > 0; }).sort(function (a, b) { return b.score - a.score; }).slice(0, 6);
  }

  function rank(cands, terms) {
    var askedTotal = Object.keys(terms).filter(function (w) { return terms[w] === 1; }).length || 1;
    cands.forEach(function (r, i) {
      r.before = i + 1;
      r.final = r.score * (1 + 0.2 * r.titleHit + 0.4 * (r.asked / askedTotal)) * (r.c.pending ? 1.6 : 1);
    });
    cands.sort(function (a, b) { return b.final - a.final; });
    cands.forEach(function (r, i) { r.after = i + 1; });
    return cands;
  }

  var GATE = 2.2; // below this the twin declines instead of guessing

  function ask(index, q) {
    var terms = understand(q);
    var ranked = rank(retrieve(index, terms), terms);
    var top = ranked[0];
    // What was asked about that no card mentions at all?
    var asked = Object.keys(terms).filter(function (w) { return terms[w] === 1; });
    var unknown = asked.filter(function (w) { return !index.df[w]; });
    var missing = unknown.filter(function (w) { return TECH[w]; });
    var knownTech = asked.some(function (w) { return TECH[w] && index.df[w]; });
    var covered = missing.length ? knownTech : unknown.length * 2 < asked.length;
    var isPrivate = !!(root.PRIVATE && root.PRIVATE.test(q));
    var pending = !isPrivate && !!top && !!top.c.pending && top.asked > 0;
    var grounded = !!top && !isPrivate && !pending && covered && top.strong && top.final >= GATE;
    var use = [];
    if (grounded) {
      use.push(top);
      var second = ranked[1];
      if (second && !top.c.solo && !second.c.solo && !second.c.pending && second.strong && second.final >= top.final * 0.8 && second.final >= GATE) use.push(second);
    }
    var conf = grounded ? Math.min(97, Math.round(100 * (1 - Math.exp(-top.final / 5)))) :
      Math.min(35, Math.round(top ? 100 * (1 - Math.exp(-top.final / 5)) : 0));
    var max = ranked.length ? ranked[0].final : 1;
    ranked.forEach(function (r) { r.rel = Math.round(100 * r.final / max); });
    return { q: q, terms: terms, ranked: ranked, grounded: grounded, pending: pending, isPrivate: isPrivate, missing: missing.map(function (w) { return TECH[w]; }), use: use, confidence: conf };
  }

  var api = { understand: understand, build: build, ask: ask, GATE: GATE };
  root.Twin = api;
  if (typeof module !== "undefined") module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
