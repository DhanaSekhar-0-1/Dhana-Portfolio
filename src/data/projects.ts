export const projects = [
  {
    title: "Price forecasting platform",
    repo: "price-forecasting-platform",
    category: "Forecasting",
    summary:
      "Compare historical prices with a 12-month forecast and explore uncertainty at 80% and 95% intervals.",
    stack: ["Python", "FastAPI", "React", "Django"],
    flow: ["Monthly prices", "Rolling validation", "Forecast API", "Dashboard"],
    detail:
      "I compared eight models using rolling windows, reserving the final 12 months for testing. The selected naïve baseline achieved 9.1% mean absolute percentage error on that holdout. The dashboard shows a historical forecast period.",
    demo: "https://price-forecasting-platform.vercel.app/",
    api: "https://price-forecasting-django.onrender.com/api/v1/metrics",
  },
  {
    title: "Fuel route optimizer",
    repo: "fuel-route-optimizer",
    category: "Optimization",
    summary:
      "Find low-cost fuel stops along a US driving route and see gallons, spend per stop and total trip cost.",
    stack: ["Django REST", "Leaflet", "OpenRouteService"],
    flow: ["Trip endpoints", "Route geometry", "Fuel stops", "Trip map"],
    detail:
      "The API requests one driving route and caches it for repeat trips. The optimizer uses station prices and vehicle range to choose stops. The default vehicle travels 500 miles per tank at 10 miles per gallon.",
    video: "https://www.loom.com/share/6893c5e2d52848f78d34e385995165ed",
  },
  {
    title: "Vireo support dashboard",
    repo: "vireo-support-dashboard",
    category: "Analytics",
    summary:
      "Explore 11,750 tickets across 44 agents to identify service delays and coaching needs.",
    stack: ["Pandas", "FastAPI", "TypeScript"],
    flow: [
      "Support tickets",
      "Metric engine",
      "AI explanation",
      "Agent review",
    ],
    detail:
      "Python calculates satisfaction, handle time and service breaches. An optional LLM explains those numbers without changing them. An independent sample of 100 tickets produced zero mismatches across 500 checks.",
  },
  {
    title: "BookLeaf lead automation",
    repo: "AI_Automation",
    category: "AI automation",
    summary:
      "Answer common publishing questions, qualify leads and send complex requests to a human.",
    stack: ["FastAPI", "MiniLM", "Mistral 7B", "n8n"],
    flow: ["Webhook", "Intent routing", "Airtable", "Team alerts"],
    detail:
      "The router checks keywords, FAQ matches and semantic similarity before calling a local model. Escalations trigger Slack or Gmail alerts. I wrote 27 pytest tests with external services mocked.",
  },
  {
    title: "BFSI call center assistant",
    repo: "BFSI-Call-Center-AI-Assistant",
    category: "Retrieval & NLP",
    summary:
      "Help support agents answer banking and insurance questions using approved replies and local policy documents.",
    stack: ["Phi-3 Mini", "LangChain", "ChromaDB"],
    flow: ["Question", "Semantic match", "Local model", "Policy retrieval"],
    detail:
      "The assistant prioritizes approved answers above a similarity threshold of 0.85. A local model handles unmatched questions, with retrieval for policy details. The dataset includes more than 150 example conversations.",
  },
];
export const crm = {
  title: "Enterprise CRM automation with Pega",
  summary:
    "I designed Pega case workflows and decision rules to automate recurring CRM tasks, reduce manual effort and keep processing consistent across cases.",
  stack: [
    "Pega Platform",
    "Case management",
    "Decisioning",
    "Workflow automation",
  ],
};
