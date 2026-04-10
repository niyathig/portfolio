// All experiences, projects, and leadership pulled from the resume.
// Peripheral nodes on the landing-page graph are rendered from this list.

const experiences = [
  {
    id: 'bcg',
    name: 'Boston Consulting Group',
    role: 'Incoming Summer Associate',
    date: 'June 2026',
    type: 'work',
    short: 'Consulting — summer associate role.',
    bullets: [
      'Incoming Summer Associate at BCG starting June 2026.',
    ],
  },
  {
    id: 'boeing',
    name: 'Boeing',
    role: 'Data Engineering Intern · Strategy & Sustainability Intern',
    date: 'May 2024 – August 2025',
    type: 'work',
    short: 'Data platform + sustainability strategy across two summers.',
    bullets: [
      'Built and productized a unified real-estate data platform ingesting 100k+ assets, released internally to analysts. Predicted to reduce cycle time by 50% and enable over $700M in value over 5 years.',
      'Owned model and schema migration workstreams for a dual-migration project (GCP→AWS and Cognos→Tableau), integrating construction and asset management feeds for unified analysis of 1.2M work orders and deployment of 27 dashboards.',
      'Led project management and analytics ($3M) for Boeing’s Sustainable Aviation Together Forum with 315+ VIP attendees. Managed communications to C-Suite in aviation, finance, energy, and UN ICAO.',
      'Mapped regulatory personas (ICAO, OEMs) and built a Smartsheet MVP automating $10M budget requests; designed a supply chain compliance feature for IAEG and OEM partners.',
    ],
  },
  {
    id: 'taxsnap',
    name: 'TaxSnap [BETA]',
    role: 'Co-founder',
    date: 'January 2025 – Present',
    type: 'work',
    link: 'https://taxsnapweb.vercel.app',
    short: 'Co-founder — automating GST/HST rebate filings with AI.',
    bullets: [
      'Built a multi-screen React Native app using Expo Router and Firestore to automate GST/HST Form 498 tax rebate filings for foreign representatives, with AI-driven form filling from receipt OCR, profile creation, and payments.',
      'Leading early go-to-market efforts by onboarding 15 US foreign representatives in Canada and India through direct outreach, validating product-market fit and gathering iterative feedback.',
    ],
  },
  {
    id: 'duke-nlp',
    name: 'Duke NLP Lab',
    role: 'Research Assistant',
    date: 'January 2025 – Present',
    type: 'research',
    short: 'ML pipelines for scientific peer review assessment.',
    bullets: [
      'Designed an end-to-end ML pipeline to assess scientific peer reviews using 10,000+ ICLR 2024 submissions — GPT-4o feature extraction and LightGBM ranking to LoRA fine-tuning on Qwen3-8B across linear layers.',
      'Evaluated model performance using nDCG@3 on a held-out 20% validation set; built Python ETL pipelines applying semantic and embedding-based NLP techniques to rank review quality.',
    ],
  },
  {
    id: 'arclight',
    name: 'Arclight Analytics',
    role: 'Research Analyst',
    date: 'July 2023 – April 2025',
    type: 'research',
    short: 'Statistical analysis of $54.6B in federal grants.',
    bullets: [
      'Drove statistical analysis for over $54.6B in grants including EDA, hypothesis testing, regression, machine learning, and network analysis; co-authored 3 reports in partnership with DOD, DOE, NSF, and NIH.',
      'Maintained and queried a 5TB PostgreSQL database capturing grants, patents, and publications across small businesses and research institutions; built Python ingestion pipelines for quarterly retrieval and updates.',
    ],
  },
  {
    id: 'octolane',
    name: 'Octolane AI (YC W24)',
    role: 'Project Manager',
    date: 'January 2024 – December 2024',
    type: 'work',
    short: 'Chrome extension prototype and GTM strategy for a YC startup.',
    bullets: [
      'Prototyped a sales pipeline Chrome extension in HTML/CSS/JavaScript aligned with user-requested automation objectives, including database connection and retrieval.',
      'Led development of a comprehensive GTM roadmap through user segmentation, competitive landscaping, and technical product audits with a team of 5 business analysts.',
    ],
  },
  {
    id: 'ai-collective',
    name: 'The AI Collective',
    role: 'Head of University Programs',
    date: 'February 2026 – Current',
    type: 'project',
    link: 'https://www.aicollective.com',
    short: 'Scaling university programs across the world’s largest AI community.',
    bullets: [
      'Scaled the university program to 30 institutions and 300+ students as University Expansion Lead for the world’s largest AI community (200,000+ members).',
      'Pursuing partnerships across India, UAE, Brazil, and Spain; managing corporate partners including OpenAI, Microsoft, and Anthropic.',
    ],
  },
  {
    id: 'prepwise',
    name: 'PrepWise',
    role: 'AI Voice Agent · GPT-4o, Supabase, Apify, React',
    date: 'May 2025',
    type: 'project',
    short: 'Live AI voice agent for behavioral interview practice.',
    bullets: [
      'Developed a live AI voice agent with publicly accessible phone-based interaction to conduct recruiter-style behavioral interview simulations with immediate feedback.',
      'Integrated Supabase, GPT-4o, and Apify APIs to enable user-specific context retrieval and personalized feedback analysis.',
    ],
  },
]

export default experiences
