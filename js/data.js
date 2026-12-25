/* All personal content lives in this file. Edit it to change what the page and the twin say.
   The twin quotes "answer" text verbatim, so write every answer as you would want to be quoted. */
(function (root) {
  var PROFILE = {
    name: "Abhijeet Joshi",
    title: "SVP, Engineering & Architecture Leader",
    focus: "Capital markets and OTC derivatives · Cloud and data platforms",
    summary: "Hands-on lead of the OTC derivatives technology team in Singapore for a global private bank, with 15+ years architecting cloud-native, distributed and data-intensive platforms in financial services and guiding globally distributed engineering teams on architecture and design.",
    stack: ["Java", "Spring Boot", "Apache Kafka", "Microservices", "Domain-based architecture", "MongoDB", "Oracle", "AWS", "Terraform", "CI/CD"],
    links: {
      email: "jabhijeet@gmail.com",
      cv: "Abhijeet_Joshi_CV.pdf",
      linkedin: "https://www.linkedin.com/in/abhijeet-joshi-5b080928",
      github: "https://github.com/jabhijeet"
    },
    stats: [
      { n: "15+", l: "years building platforms for banks" },
      { n: "~50", l: "engineers worked with across global projects, on architecture and design" },
      { n: "~75%", l: "faster time-to-production" },
      { n: "~80%", l: "less manual work through STP" }
    ],
    roles: [
      {
        id: "bank", from: 2018.5, to: 2027, when: "Jul 2018 to now",
        title: "Senior Associate to Senior Vice President", org: "Global private bank", place: "Singapore",
        line: "Joined in July 2018 as Senior Associate, then Vice President, and Senior Vice President since 2023. I lead the OTC derivatives technology team in Singapore, hands-on, and I am the first point of contact in APAC when these platforms have an issue.",
        points: [
          "Also part of the design and architecture strategy team for these platforms",
          "Guide architecture and design across multiple global projects, working with ~50 engineers in Asia, Europe and the US",
          "Work closely with Executive Directors and Managing Directors, and take on cross-functional assignments beyond my own team",
          "Directed the modernization of derivatives platforms from legacy technology to cloud-native microservices, cutting time-to-production by ~75%",
          "Architected automated straight-through processing across derivatives workflows, cutting manual intervention by ~80%",
          "Designed high-throughput, event-driven processing on Spring Boot and Apache Kafka",
          "Architected and delivered an enterprise derivatives data platform, from trade ingestion to accounting and enterprise-wide data access",
          "Contribute to architecture reviews, solution proposals, technology decisions and investment priorities",
          "Selected among the firm's top 100 technologists globally (2022), and now a chapter lead for its senior engineering community in Singapore"
        ]
      },
      {
        id: "cts", from: 2014.25, to: 2018.5, when: "Apr 2014 to Jun 2018",
        title: "Senior Associate", org: "Cognizant Technology Solutions", place: "Singapore",
        line: "Digital private banking transformation for a leading Swiss private bank in APAC.",
        points: [
          "Workflow platforms for client onboarding, KYC/AML, portfolio reviews and investment proposal generation",
          "Portfolio reporting and portfolio management workflows on Spring Boot and Apache Camel",
          "Introduced unit and automated testing for Appway-based workflows",
          "Mentored junior engineers and ran cross-team knowledge sharing"
        ]
      },
      {
        id: "bjss", from: 2011.83, to: 2014.0, when: "Nov 2011 to Jan 2014",
        title: "Graduate Software Engineer", org: "BJSS Ltd", place: "Leeds, UK",
        line: "Components for FX trading platforms at a leading UK investment bank.",
        points: [
          "Built resilience-testing utilities inspired by chaos engineering that exposed race conditions in distributed systems",
          "Set up Artifactory and CI/CD tooling, cutting build and deployment cycle time by ~50%",
          "Built mocked services so integration tests no longer depended on remote systems"
        ]
      },
      {
        id: "wipro", from: 2009.92, to: 2010.6, when: "Dec 2009 to Aug 2010",
        title: "Project Engineer", org: "Wipro Technologies", place: "Bangalore, India",
        line: "Backend and UI for telecom fault management systems.",
        points: [
          "Automated integrations with network tower systems for real-time fault detection",
          "JUnit and Mockito test suites, QA documentation and knowledge transfer"
        ]
      }
    ],
    study: { from: 2010.7, to: 2011.75, label: "MSc, University of Manchester" },
    certGroups: [
      { g: "Architecture", items: ["TOGAF 9 Certified"] },
      { g: "AI", items: ["Executive Certificate in AI Strategy and Product Innovation, MIT xPRO"] },
      { g: "Cloud", items: ["AWS Cloud Practitioner", "HashiCorp Terraform Associate"] },
      { g: "Agile and product", items: ["Certified Scrum Product Owner (CSPO)", "Advanced Certified Scrum Developer (A-CSD)"] }
    ],
    skills: [
      { g: "Architecture", items: ["Enterprise architecture", "Domain-based architecture", "Microservices", "Event-driven architecture", "Distributed systems", "Platform modernization"] },
      { g: "Engineering", items: ["Java", "Spring Boot", "Apache Kafka", "Apache Camel", "REST"] },
      { g: "Data", items: ["MongoDB", "Oracle", "Data Mesh", "Data platforms"] },
      { g: "Cloud", items: ["AWS", "S3", "Cloud Foundry", "Terraform"] },
      { g: "Delivery practices", items: ["CI/CD", "TDD", "Automated testing", "Agile and Scrum"] },
      { g: "Capital markets", items: ["OTC derivatives", "Murex", "Trade lifecycle", "STP", "Mark-to-market", "Private banking"] },
      { g: "Leadership", items: ["Technology strategy", "Technology roadmaps", "Global and matrix teams"] }
    ],
    education: [
      "MSc Advanced Computer Science and IT Management, University of Manchester, Merit, 2011",
      "BTech in Information Technology, SGGS Institute, Distinction, 2008"
    ],
    starters: [
      "What has he modernized, and what changed?",
      "What is a hard architecture trade-off he has made?",
      "How does he migrate without disrupting the business?",
      "How does he balance speed with risk and regulation?",
      "How does he influence teams he doesn't manage?",
      "How hands-on is he?",
      "How deep is his capital markets knowledge?"
    ]
  };

  var KB = [
    { id: "overview", title: "Who Abhijeet is", from: "CV summary",
      keywords: "who abhijeet joshi about profile summary introduction background overview himself yourself bio",
      answer: "I'm <strong>Abhijeet Joshi</strong>, an engineering and architecture leader with 15+ years in financial services. I joined a <strong>global private bank</strong> in Singapore in 2018 as a Senior Associate, moved up to Vice President, and have been a <strong>Senior Vice President</strong> since 2023. I lead its <strong>OTC derivatives technology team in Singapore</strong>, hands-on. My work sits where capital markets meet cloud-native, event-driven and data-platform architecture." },
    { id: "current", title: "Current role", from: "Work experience",
      keywords: "current role today now job bank svp senior vice president singapore position responsibilities join joined joining bank bank promoted lead team apac vp associate title progression employer company",
      answer: "Since July 2018 I've been with a <strong>global private bank</strong> in Singapore: first as a Senior Associate, then Vice President, and <strong>Senior Vice President since 2023</strong>. I <strong>lead the OTC derivatives technology team in Singapore</strong>, hands-on, and sit on the design and architecture strategy team. Across multiple global projects I've worked with about 50 engineers, guiding architecture and design, and I work closely with Executive Directors and Managing Directors." },
    { id: "leadership", title: "Working with distributed teams", from: "Work experience",
      keywords: "lead leadership manage management team teams people report reports reporting engineers global distributed matrix size org scale stakeholders guide mentor",
      answer: "I lead the <strong>OTC derivatives technology team in Singapore</strong>, hands-on. My architecture role is wider than that team: across multiple global projects I've worked with <strong>about 50 engineers</strong> in Asia, Europe and the US, and <strong>guided them on architecture and design</strong>. I partner with senior technology and business stakeholders on the decisions that shape the platforms." },
    { id: "modernization", title: "Derivatives platform transformation", from: "Work experience",
      keywords: "modernized modernised modernize changed modernization modernisation transformation legacy migration microservices cloud release velocity time to production deliver delivered result impact outcome achievement",
      answer: "I directed the modernization of strategic derivatives platforms, moving legacy technology to <strong>cloud-native microservices</strong>. Time-to-production fell by <strong>about 75%</strong>." },
    { id: "stp", title: "Reducing operational risk with STP", from: "Work experience",
      keywords: "stp straight through processing automation automate manual intervention workflow operations efficiency operational risk reduce reduced errors controls touches",
      answer: "I architected automated <strong>straight-through processing (STP)</strong> across OTC derivatives workflows, which cut manual intervention by <strong>about 80%</strong>. Fewer manual touches on derivatives workflows means fewer chances for operational error." },
    { id: "influence", title: "Influencing teams he doesn't manage", from: "Work experience · Recognition",
      keywords: "influence influencing without authority dont manage teams buy in alignment align persuade convince disagree conflict cross team matrix guide",
      answer: "Most of the engineers I work with aren't in my reporting line. Across multiple global projects I've guided <strong>about 50 engineers</strong> in Asia, Europe and the US on architecture and design, and I contribute to architecture reviews, solution proposals and technology decisions. I also take on <strong>cross-functional assignments</strong>, and as a <strong>chapter lead</strong> for the firm's senior engineering community in Singapore I bring engineers together across teams. When I was selected among the firm's top technologists in 2022, one reason was influencing complex technology decisions with Managing Director-level stakeholders." },
    { id: "production", title: "Production issues and support", from: "Work experience",
      keywords: "production incident incidents issues support outage on call firefight problem handle handling apac first point contact escalation resilience",
      answer: "I'm the <strong>first point of contact in APAC</strong> when the derivatives platforms my team supports have an issue, and I lead that team hands-on, so problems come to me first in the region. Resilience has been a theme since BJSS, where I built chaos-engineering style tools that exposed race conditions in distributed systems." },
    { id: "stakeholders", title: "Working with senior stakeholders", from: "Work experience · Recognition",
      keywords: "stakeholder stakeholders business executives md mds ed eds executive directors managing directors communicate communication partner board",
      answer: "I work closely with <strong>Executive Directors and Managing Directors</strong>, partnering on architecture decisions, platform strategy and multi-year transformation, and translating business priorities into future-state architectures and roadmaps. My 2022 selection among the firm's top technologists recognised strategic communication and influencing decisions with <strong>Managing Director-level stakeholders</strong>." },
    { id: "eventdriven", title: "Event-driven processing with Kafka", from: "Work experience",
      keywords: "distributed system systems kafka event driven streaming spring boot throughput scalability resilience messaging asynchronous high performance",
      answer: "I designed high-throughput, <strong>event-driven processing platforms on Spring Boot and Apache Kafka</strong>, improving scalability, resilience and processing efficiency for globally distributed derivatives workloads." },
    { id: "archstrategy", title: "Design and architecture strategy", from: "Work experience",
      keywords: "governance design architecture strategy team review decisions standards investment priorities solution proposals principles direction",
      answer: "Alongside leading the OTC derivatives technology team in Singapore, I'm part of the <strong>design and architecture strategy team</strong> for strategic OTC derivatives platforms. I contribute to architecture reviews, solution proposals, technology decisions and investment priorities, and help keep them aligned with business and platform goals." },
    { id: "strategy", title: "Technology strategy and roadmaps", from: "Executive impact",
      keywords: "strategy strategic roadmap roadmaps vision future state direction multi year planning business priorities set",
      answer: "I translate business priorities into <strong>future-state architectures and multi-year technology roadmaps</strong>. I helped lay the architectural foundation for a multi-year private bank transformation programme: core platform capabilities, integration patterns and future-state direction." },
    { id: "domainarch", title: "Domain-based architecture", from: "Architecture practice",
      keywords: "domain based architecture domain driven ddd bounded context design microservices",
      answer: "I use <strong>domain-based architecture</strong> alongside microservices and event-driven design, structuring platforms around business domains such as the OTC derivatives trade lifecycle, accounting and data consumption." },
    { id: "dataplatform", title: "Derivatives data platform", from: "Work experience",
      keywords: "data platform pipelines pipeline ingestion batch asynchronous accounting balance positions portfolio data mesh built",
      answer: "I architected and delivered an enterprise <strong>derivatives data platform</strong>: end-to-end trade ingestion covering asynchronous and batch flows, accounting and balance computation across positions, and data-mesh style access so other parts of the enterprise could use the data." },
    { id: "cloud", title: "Cloud experience", from: "Work experience · Certifications",
      keywords: "cloud aws s3 cloud foundry terraform infrastructure cloud native migration",
      answer: "I've led the move of legacy platforms to <strong>cloud-native microservices</strong>. My cloud toolkit is <strong>AWS, S3, Cloud Foundry and Terraform</strong>, and I hold the AWS Cloud Practitioner and HashiCorp Terraform Associate certifications." },
    { id: "domain", title: "Capital markets domain", from: "Core competencies",
      keywords: "deep depth knowledge domain capital markets otc derivatives private banking trading murex trade lifecycle mark to market finance banking wealth fx",
      answer: "I combine engineering with <strong>capital markets domain depth</strong>: OTC derivatives, Murex, the trade lifecycle, STP and mark-to-market, plus private banking workflows such as onboarding, KYC/AML and portfolio reviews. Earlier I built components for FX trading platforms." },
    { id: "stack", title: "Technology stack", from: "Technical skills",
      keywords: "stack technologies technology tools skills databases java spring boot springboot camel kafka rest api microservices aws s3 terraform tdd",
      answer: "The stack I work in: <strong>Java, Spring Boot, Apache Kafka and Apache Camel</strong> for services and event-driven processing; REST, microservices and domain-based architecture; <strong>MongoDB and Oracle</strong> for data; <strong>AWS, S3, Cloud Foundry and Terraform</strong> for cloud; and <strong>CI/CD</strong>, TDD and automated testing as everyday practice." },
    { id: "cicd", title: "CI/CD and engineering practices", from: "Technical skills · Work experience",
      keywords: "ci cd cicd continuous integration deployment pipeline devops tdd automated testing test artifactory release engineering practices quality",
      answer: "CI/CD has run through my career: at BJSS I set up Artifactory and <strong>CI/CD tooling that cut build and deployment time by about 50%</strong>, at Cognizant I introduced automated testing, and in my current role platform modernization cut time-to-production by <strong>about 75%</strong>. TDD and automated testing are standard practice for me." },
    { id: "handson", title: "Hands-on engineering", from: "Technical skills · Public project",
      keywords: "hands on handson code coding programming technical depth programmer still write java spring github",
      answer: "I lead hands-on. My roots are in <strong>Java, Spring Boot, Apache Camel and Kafka</strong>, and I design the event-driven and data-ingestion architecture my team builds on. You can read my code: the trade-store project on my GitHub is a Spring Boot service with Kafka ingestion, MongoDB, OAuth2 security and a tested CI pipeline." },
    { id: "chapter", title: "Engineering community chapter lead", from: "Leadership",
      keywords: "chapter lead expert engineer community guild",
      answer: "I'm a <strong>chapter lead in Singapore</strong> for my firm's senior engineering community, after being selected among its top 100 technologists globally in 2022." },
    { id: "crossfunctional", title: "Cross-functional assignments", from: "Leadership",
      keywords: "cross functional assignments beyond team projects initiatives wider firm",
      answer: "Beyond leading my team, I take on <strong>cross-functional assignments</strong> across the firm, working closely with <strong>Executive Directors and Managing Directors</strong>." },
    { id: "recognition", title: "Recognition", from: "Leadership recognition",
      keywords: "recognition award expert engineer program top 100 technologists selected achievement achievements proud",
      answer: "In 2022 I was selected among my firm's <strong>top 100 technologists globally</strong>, for engineering thinking, technical ownership, strategic communication and influencing complex technology decisions with Managing Director-level stakeholders. I'm now a <strong>chapter lead</strong> for that community in Singapore." },
    { id: "certs", title: "Certifications", from: "Certifications",
      keywords: "certification certifications certified togaf aws terraform cspo scrum agile product owner mit ai credentials architecture",
      answer: "My certifications: <strong>TOGAF 9</strong> for enterprise architecture; the <strong>Executive Certificate in AI Strategy and Product Innovation from MIT xPRO</strong>; <strong>Certified Scrum Product Owner</strong> and <strong>Advanced Certified Scrum Developer</strong> for agile and product ownership; and <strong>AWS Cloud Practitioner</strong> and <strong>HashiCorp Terraform Associate</strong> for cloud." },
    { id: "togaf", title: "Architecture certification", from: "Certifications",
      keywords: "togaf architecture certification enterprise architect framework",
      answer: "I'm <strong>TOGAF 9 certified</strong>, the enterprise architecture framework I draw on for future-state architectures, roadmaps and architecture reviews." },
    { id: "agile", title: "Agile and product ownership", from: "Certifications",
      keywords: "agile scrum product owner ownership cspo csd a csd backlog sprint",
      answer: "I'm a <strong>Certified Scrum Product Owner (CSPO)</strong> and an <strong>Advanced Certified Scrum Developer (A-CSD)</strong>, so I work comfortably on both sides of agile delivery: shaping the product backlog and engineering the increments." },
    { id: "ai", title: "AI training", from: "Certifications",
      keywords: "ai artificial intelligence genai llm machine learning ml product innovation mit xpro course training",
      answer: "I completed the <strong>Executive Certificate in AI Strategy and Product Innovation at MIT xPRO</strong>. This page's twin is a small example of the retrieval pattern: it runs in your browser and answers only from my CV and public projects." },
    { id: "databases", title: "Databases: MongoDB and Oracle", from: "Technical skills · Public project",
      keywords: "database databases db sql nosql relational document store mongodb oracle schema persistence transactions",
      answer: "I work with <strong>MongoDB and Oracle</strong>. My public trade-store project on GitHub shows how I use MongoDB: it holds the trade history and the read views, kept separate from the store that owns the trade state." },
    { id: "fit-cto", solo: true, title: "Why CTO or VP Engineering", from: "Work experience · Recognition",
      keywords: "cto vpe chiefeng engineering leader executive fit why",
      answer: "I bring three things a CTO or VP Engineering needs together: <strong>delivery results, architecture judgement and credibility with engineers</strong>.<br><br><strong>What I've delivered:</strong> a platform modernization that cut time-to-production by <strong>about 75%</strong>; straight-through processing that cut manual work by <strong>about 80%</strong>; and an enterprise derivatives data platform, from ingestion to accounting.<br><br><strong>How I lead:</strong> I lead a team hands-on, guide architecture on projects involving about 50 engineers across three regions, and turn business priorities into multi-year roadmaps, working closely with Executive Directors and Managing Directors.<br><br><strong>Why it holds up:</strong> 15+ years in regulated financial services, top 100 technologists in my firm (2022), TOGAF 9, and an MIT xPRO certificate in AI strategy." },
    { id: "fit-arch", solo: true, title: "Why Head of Architecture", from: "Work experience · Public project",
      keywords: "headarch chief architect head architecture fit why",
      answer: "I set direction and stay close to the build. <strong>What I've delivered:</strong> the move of legacy derivatives platforms to cloud-native microservices (time-to-production down <strong>about 75%</strong>), straight-through processing (manual work down <strong>about 80%</strong>) and an enterprise derivatives data platform.<br><br><strong>How I work:</strong> architecture reviews, technology decisions and investment priorities as part of the design and architecture strategy team, guiding design on projects involving about 50 engineers. My public architecture-governance project shows my approach: standards written as testable rules and checked in the delivery pipeline, with people deciding the exceptions. I'm TOGAF 9 certified." },
    { id: "fit-staff", solo: true, title: "Why Staff or Principal Engineer", from: "Work experience · Recognition",
      keywords: "staff principal engineer distinguished ic individual contributor fit why",
      answer: "I designed high-throughput event-driven processing on Spring Boot and Kafka, architected end-to-end trade ingestion and an enterprise derivatives data platform, and still lead hands-on. In 2022 I was selected among my firm's <strong>top 100 technologists globally</strong>, and I'm now a <strong>chapter lead</strong> for that community." },
    { id: "fit-delivery", solo: true, title: "Why senior delivery leadership", from: "Work experience · Certifications",
      keywords: "delivery senior delivery lead head delivery programme execution velocity fit why",
      answer: "The platform modernization I directed cut time-to-production by <strong>about 75%</strong>; STP cut manual intervention by <strong>about 80%</strong>; and earlier CI/CD work cut build and deployment time by about 50%. I'm a Certified Scrum Product Owner." },
    { id: "fit-cm", solo: true, title: "Why Capital Markets Technology Lead", from: "Work experience · Core competencies",
      keywords: "capital markets technology lead otc derivatives lead markets fit why trading",
      answer: "I lead an OTC derivatives technology team in Singapore, and work across the trade lifecycle, STP and mark-to-market. I built an enterprise derivatives data platform, and earlier built FX trading components for a UK investment bank and private banking platforms for a Swiss private bank." },
    { id: "cognizant", title: "Cognizant, private banking", from: "Work experience",
      keywords: "cognizant swiss private bank onboarding kyc aml appway camel portfolio reporting 2014 2018 consulting",
      answer: "From 2014 to 2018 I was a <strong>Senior Associate at Cognizant</strong> in Singapore, on digital private banking transformation for a leading Swiss private bank in APAC. I delivered workflow platforms for client onboarding, KYC/AML, portfolio reviews and investment proposals, built portfolio reporting on Spring Boot and Apache Camel, introduced automated testing for Appway workflows and mentored junior engineers." },
    { id: "bjss", title: "BJSS, FX trading", from: "Work experience",
      keywords: "bjss leeds uk fx trading chaos engineering resilience race condition artifactory 2011 2014 investment bank",
      answer: "At <strong>BJSS</strong> in Leeds (2011 to 2014) I built components for FX trading platforms at a leading UK investment bank. I wrote resilience-testing tools inspired by chaos engineering that exposed race conditions, and set up Artifactory and CI/CD tooling that cut build and deployment time by <strong>about 50%</strong>." },
    { id: "wipro", title: "Wipro, telecom", from: "Work experience",
      keywords: "wipro bangalore telecom fault management first job start career 2009 2010 junit mockito",
      answer: "I started my career at <strong>Wipro Technologies</strong> in Bangalore (2009 to 2010), building backend and UI for telecom fault management, including automated integrations with network tower systems for real-time fault detection." },
    { id: "education", title: "Education", from: "Education",
      keywords: "education degree university manchester msc masters bachelor btech sggs study studied qualification",
      answer: "I hold an <strong>MSc in Advanced Computer Science and IT Management</strong> from the University of Manchester (Merit, 2011) and a <strong>BTech in Information Technology</strong> from SGGS Institute (Distinction, 2008)." },
    // Questions senior panels ask. A card marked pending has no answer yet, and the twin says so.
    { id: "p-tradeoff", title: "A hard architecture trade-off", from: "Public project: trade-store",
      keywords: "trade off tradeoff tradeoffs hardest hard difficult toughest technical toughest decision decision decisions chose choice alternatives compromise consistency outbox",
      answer: "One you can inspect in my public trade-store project: how to keep the main database, the MongoDB read store and Kafka in step when a trade changes. Writing to all three directly is simpler, but a failure halfway leaves them disagreeing. I chose a <strong>transactional outbox</strong>: the trade and its event commit together in the main database, and a relay delivers the event onwards.<br><br><strong>What I gave up:</strong> the read views are eventually consistent, and there is a relay to run and monitor. <strong>Why it was worth it:</strong> for trades, a slightly late view is acceptable; a lost or invented one is not." },
    { id: "p-disrupt", title: "Migrating without disrupting the business", from: "Work experience · Public project",
      keywords: "without disrupting disruption disrupt downtime cutover cut over parallel run strangler migration migrate migrating approach business continuity big bang zero",
      answer: "I move in <strong>waves, never a big bang</strong>. First map the dependencies and mark which ones are unconfirmed. Then sequence the moves so that every in-between state is safe to run and still meets its controls, keep a bridge between old and new, and work around business freeze periods. Each wave has named owners who sign off before the old path is retired. My public architecture-governance project sets this method out in detail, and modernizing live derivatives platforms, with time-to-production down <strong>about 75%</strong>, is where I've led this kind of change." },
    { id: "p-risk", title: "Balancing speed with risk and regulation", from: "Work experience · Public project",
      keywords: "balance balancing speed fast risk risks regulation regulator regulatory regulated compliance controls control governance tension audit",
      answer: "I try to remove the trade-off by <strong>making controls part of delivery</strong>, not a meeting at the end. In my public architecture-governance project, standards are testable rules that run in each team's pipeline. A clean change moves fast, a real exception goes to a named person, and <strong>missing information blocks a release instead of counting as a pass</strong>. At work, straight-through processing followed the same idea: automating the workflow cut manual intervention by <strong>about 80%</strong>, which also means fewer chances for operational error." },
    { id: "p-people", title: "Growing engineers", from: "Work experience",
      keywords: "hire hires hiring recruit grow growing develop talent coach coaching mentor mentoring culture build team retention junior engineers people",
      answer: "I grow engineers through <strong>the work itself</strong>: guiding design decisions and architecture reviews on projects involving about 50 engineers, and staying hands-on so the advice is practical. As a <strong>chapter lead</strong> for my firm's senior engineering community in Singapore, I bring engineers together beyond their own teams. Earlier, at Cognizant, I mentored junior engineers and ran cross-team knowledge sharing. For how I hire, ask me directly." },
    { id: "p-failure", pending: true, title: "A failure and what he learned", from: "Not written yet",
      keywords: "failure failed mistake lesson learned regret wrong went" },
    { id: "p-buy", title: "Build versus buy", from: "Public project: architecture governance",
      keywords: "build buy vs versus vendor vendors product off shelf in house open source",
      answer: "My test: <strong>buy or adopt what is commodity, build where the fit decides whether it works</strong>. A recorded example from my public architecture-governance project: for policy checks I compared a mature general-purpose policy engine with a small rule format of our own. The engine was more powerful, but the people who own the controls couldn't read its language, so their approval would have been a formality. I chose the small readable format, and accepted that it can express less." },
    { id: "cv", solo: true, title: "Download his CV", from: "CV",
      keywords: "cv resume curriculum vitae download pdf copy file",
      answer: "You can download my CV here: <a href=\"Abhijeet_Joshi_CV.pdf\" target=\"_blank\" rel=\"noopener\"><strong>Abhijeet_Joshi_CV.pdf</strong></a> (two pages)." },
    { id: "contact", title: "How to reach him", from: "Contact",
      keywords: "contact email reach linkedin github talk connect touch call",
      answer: "The best way to reach me is email at <strong>jabhijeet@gmail.com</strong>, or on LinkedIn. The links are at the bottom of this page." }
  ];

  // Personal and career-plan questions the twin never answers, whatever the cards say.
  var PRIVATE = /relocat|notice period|salary|compensation|\bctc\b|\bvisa\b|work permit|citizenship|\b(when|how soon) (can|could|will|would) (he|you|abhijeet) (join|start)|\b(his|your) availability|\bavailable (to|for|from)\b|\b(open to|looking for|interested in)\b|\b(is|will|would|can|does) (he|you|abhijeet)\b.*\b(moving|move|shift|shifting|returning|return)\b|\b(why|is|are|will).*\b(leaving|leave|quit|quitting|resign)|job (hunt|search|change)/i;

  root.PRIVATE = PRIVATE;
  root.PROFILE = PROFILE;
  root.KB = KB;
  if (typeof module !== "undefined") module.exports = { PROFILE: PROFILE, KB: KB, PRIVATE: PRIVATE };
})(typeof window !== "undefined" ? window : globalThis);
