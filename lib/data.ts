export const services = [
  { title: "Custom software", text: "Internal tools, portals and platforms shaped around how your team really works.", tags: ["Workflow apps", "Dashboards", "Integrations"] },
  { title: "SaaS development", text: "From first MVP to a multi-tenant product with billing, roles and analytics.", tags: ["Multi-tenant", "Subscriptions", "Admin panels"] },
  { title: "Web development", text: "Fast, search-friendly sites and web apps that load quickly and convert.", tags: ["Next.js / React", "WordPress", "Laravel"] },
  { title: "Mobile apps", text: "Android and iOS apps from a single codebase with native-feeling polish.", tags: ["Flutter", "React Native", "App store launch"] },
  { title: "AI and automation", text: "Chat assistants, document processing and automations that remove repeat work.", tags: ["Chatbots", "Workflow automation", "API agents"] },
  { title: "ERP systems", text: "One system for accounting, inventory, HR and sales, tuned to your business.", tags: ["Accounting", "Inventory", "HR and payroll"] },
  { title: "UI/UX design", text: "Research, wireframes and polished interfaces your users understand at once.", tags: ["Prototypes", "Design systems", "Usability review"] },
  { title: "Cloud and DevOps", text: "Reliable hosting, CI/CD pipelines and monitoring so releases stay calm.", tags: ["AWS / GCP", "Docker", "Monitoring"] },
  { title: "Digital marketing", text: "SEO, paid ads and content that bring the right visitors to what you built.", tags: ["SEO", "Meta and Google Ads", "Analytics"] },
];

export const solutions = [
  ["School management", "Admissions, fees, results, parents"],
  ["Hospital and clinic", "Appointments, records, billing"],
  ["Retail POS", "Sales, stock, multi-branch reports"],
  ["HR and payroll", "Attendance, leave, salary sheets"],
  ["CRM", "Leads, pipeline, follow-ups"],
  ["Accounting ERP", "Ledgers, invoices, tax-ready reports"],
  ["Manufacturing", "Orders, production, materials"],
  ["E-commerce", "Storefront, payments, delivery"],
];

export const process = [
  ["Discover", "We learn your goals, users and constraints, then write down what success looks like."],
  ["Plan", "Scope, milestones, team and a fixed roadmap you can approve before work starts."],
  ["Design", "Wireframes and clickable prototypes you test and sign off before any code."],
  ["Build", "Short sprints with a working demo every week and code you own."],
  ["Test", "Manual and automated checks across devices, load and security basics."],
  ["Launch and improve", "Deployment, monitoring and ongoing support as real users arrive."],
];

export const plans = [
  { name: "Starter website", blurb: "Business or portfolio site, live fast.", price: "$800", unit: "from", cta: "Request a quote", popular: false,
    items: ["Up to 8 custom pages", "Responsive, SEO-ready build", "Contact form and analytics", "14 days of free fixes"] },
  { name: "MVP build", blurb: "Web or mobile product, ready for first users.", price: "$2,500", unit: "from", cta: "Plan your MVP", popular: true,
    items: ["Product discovery workshop", "UI/UX design and prototype", "Core features and admin panel", "Deployment and handover"] },
  { name: "Dedicated team", blurb: "Ongoing capacity for growing products.", price: "$2,800", unit: "from / month", cta: "Discuss your team", popular: false,
    items: ["Developers, designer, QA", "Weekly planning and demos", "Scale up or down monthly", "Priority support"] },
];

export const why = [
  ["One team, start to finish", "Strategy, design, code and marketing under one roof, with no hand-off gaps."],
  ["Business first", "We ask what a feature earns or saves before we estimate how long it takes."],
  ["Support after launch", "Fixes, updates and growth work continue once the product is live."],
];

export const compare = {
  head: ["What you need", "Trovexo", "In-house hire", "Freelancer", "No-code tools"],
  rows: [
    ["Design, build and marketing together", "Yes", "Needs several hires", "Usually one skill", "Limited"],
    ["Starts within days", "Yes", "Months to hire", "Depends on availability", "Yes"],
    ["Custom logic and integrations", "Full", "Full", "Varies", "Hits limits"],
    ["You own the code", "Yes", "Yes", "Varies", "No"],
    ["Backup if someone leaves", "Team cover", "Risky", "Risky", "Platform lock-in"],
  ],
};

export const stack: [string, string[]][] = [
  ["Frontend", ["React", "Next.js", "Vue", "Tailwind CSS", "TypeScript"]],
  ["Backend", ["Laravel", "Node.js", "Python", "PostgreSQL", "MySQL", "WordPress"]],
  ["Mobile", ["Flutter", "React Native"]],
  ["Cloud and AI", ["AWS", "Docker", "GitHub Actions", "OpenAI and Claude APIs", "n8n"]],
];

export const faqs = [
  ["What does Trovexo do?", "We design and build websites, web and mobile apps, SaaS products, ERP systems and AI automations, and we run the marketing that brings users to them."],
  ["How much does a project cost?", "It depends on scope. A starter website, an MVP and a dedicated team have different price ranges. Tell us what you need and you receive a written quote, usually within two working days."],
  ["How long does it take?", "A business website often takes two to three weeks. An MVP typically takes six to twelve weeks. We give a dated roadmap before you pay for the build."],
  ["Can you improve a product we already have?", "Yes. We review the code, performance and design first, then fix, extend or rebuild the parts that hold you back."],
  ["Do you sign an NDA?", "Yes, on request and before you share any project details."],
  ["What happens after launch?", "You get a free fix window, then choose a monthly support plan or a dedicated team for new features."],
  ["How do we start?", "Send the form below or book a call. We talk through the idea, then reply with a plan and quote."],
];
