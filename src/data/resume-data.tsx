import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons";

export const RESUME_DATA = {
  name: "Nazih Kalo",
  initials: "NK",
  location: "Brooklyn, NY",
  locationLink: "https://www.google.com/maps/place/Brooklyn,+NY/@40.6501,-73.9496,12z",
  about:
    "Data scientist and engineer building LLM agents, evaluation systems and training data pipelines.",
  summary:
    "Data science lead and engineer who has worked across the model lifecycle: labeling and ground truth quality at Scale AI, dataset-to-deployment ownership at Hive, recommender systems at CyberConnect, and LLM agents and experimentation at Phantom. Focused on evaluation, data quality and post-training.",
  headline:
    "I build LLM agents, and the evals and data systems that make them reliable.",
  intro:
    "Head of Data Science at Phantom. I'm getting back to hands-on model training, with a focus on post-training, evals and data quality.",
  avatarUrl: "/me.jpeg",
  personalWebsiteUrl: "https://nazih.fyi",
  contact: {
    email: "nazihkalo@gmail.com",
    social: [
      {
        name: "GitHub",
        url: "https://github.com/nazihkalo",
        icon: GitHubIcon,
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/nazih-kalo/",
        icon: LinkedInIcon,
      },
      {
        name: "Twitter",
        url: "https://twitter.com/kalo_nazih",
        icon: XIcon,
      },
    ],
  },
  education: [
    {
      school: "University of Chicago",
      degree: "MSc Data Science",
      start: "2019",
      end: "2020",
      description: "Coursework: Advanced ML, Deep Learning, NLP, Big Data, Data Engineering. First place, Facebook Hackathon 2019 (website-building chatbot)."
    },
    {
      school: "University of California, Berkeley",
      degree: "B.A Economics",
      start: "2014",
      end: "2017",
      description: "Certificate in Entrepreneurship & Technology, IEOR Department"
    },
  ],
  work: [
    {
      company: "Phantom",
      link: "https://phantom.com",
      logo: "/logos/Phantom-Icon_Transparent_Purple.svg",
      badges: ["SF / NYC", "LLM Agents", "Evaluation", "Experimentation", "Python"],
      title: "Head of Data Science",
      start: "Aug 2023",
      end: "Present",
      highlight:
        "LLM agents, evaluation and experimentation for a product with 15M+ monthly users.",
      description: (
        <>
          <ul className="list-inside list-disc">
            <li>Led the 0→1 build of a multi-agent data science system (Google ADK) that plans, executes and cross-validates analyses across Snowflake, Amplitude, Sigma and code repositories</li>
            <li>Implemented its automated QA loops, source bake-offs and cost guardrails to improve answer reliability and reduce hallucinations</li>
            <li>Built the experimentation platform from zero to hundreds of A/B tests per quarter (42% win rate), with guardrails, selective holdouts and bias mitigation to protect causal validity</li>
            <li>Built near-real-time pipelines (ClickHouse, Snowflake) behind Trending Tokens and Top Apps for 15M+ monthly users, cutting data latency from minutes to seconds and unblocking 8 product teams</li>
            <li>Data lead: mentored 7 data scientists and engineers; set the platform roadmap, SLAs and data quality standards (tests, lineage, CDC)</li>
            <li>Owned metrics and market-share analysis for the $150M Series C</li>
          </ul>
        </>
      ),
    },
    {
      company: "CyberConnect",
      // The company site is offline, so the name is shown without a link
      link: null,
      logo: "/logos/cyber_logo.svg",
      badges: ["San Francisco", "Recommenders", "Embeddings", "Python", "Spark"],
      title: "Head of Data",
      start: "May 2022",
      end: "Aug 2023",
      highlight:
        "Recommender systems, embedding search and the data platform underneath them.",
      description: (
        <>
          <ul className="list-inside list-disc">
            <li>Shipped a recommendation system to 100k+ users, owning offline metrics (precision, recall, coverage) and online experimentation</li>
            <li>Implemented embedding-based deduplication and similarity search (Pinecone) to improve training data diversity and reduce noise</li>
            <li>Built the data platform from scratch with Airflow, Databricks and dbt, including dataset validation and monitoring for ML consumption</li>
            <li>Translated ambiguous product goals into measurable data quality and ML performance roadmaps</li>
          </ul>
        </>
      ),
    },
    {
      company: "Scale AI",
      link: "https://scale.com",
      logo: "/logos/scaleai.png",
      badges: ["San Francisco", "Training Data", "Labeling Quality", "Python"],
      title: "Product/Data Analyst & Data Engineer",
      start: "Sep 2020",
      end: "May 2022",
      highlight:
        "Ground truth quality and labeling pipelines for production ML systems.",
      description: (
        <>
          <ul className="list-inside list-disc">
            <li>Led ground truth quality work: error analysis, annotator agreement metrics, guideline revisions and automated QA checks</li>
            <li>Reduced LiDAR and video labeling time by 34% by improving ML pre-labels, redesigning pipelines and enabling lower-spec devices</li>
            <li>Ran cost-quality tradeoff experiments on labeling workflows, reducing variance ~50% while maintaining accuracy</li>
            <li>Owned pipelines for large-scale data extraction and labeling programs supporting Fortune 500 ML systems</li>
            <li>Built monitoring for label latency, coverage gaps and drift, enabling faster iteration with ML teams</li>
          </ul>
        </>
      ),
    },
    {
      company: "Hive AI",
      link: "https://thehive.ai",
      logo: "/logos/hiveai.jpeg",
      badges: ["San Francisco", "Model Training", "Data Quality"],
      title: "Product Analyst",
      start: "Jun 2020",
      end: "Sep 2020",
      highlight:
        "Content moderation models, from dataset through deployment.",
      description: (
        <>
          <ul className="list-inside list-disc">
            <li>Increased model F1 by 24% through targeted error mining, label audits and human-in-the-loop review</li>
            <li>Owned the dataset, training and deployment lifecycle for ML moderation models</li>
            <li>Defined production SLAs and post-launch monitoring for model and data quality</li>
          </ul>
        </>
      ),
    },
    {
      company: "Apple",
      link: "https://apple.com",
      logo: "/logos/apple.svg",
      badges: ["Cupertino", "Data Analysis", "Operations"],
      title: "Operations Intern",
      start: "2018",
      end: "2018",
      highlight:
        "Spend forecasting and data pipelines for iPhone development builds.",
      description: (
        <>
          <ul className="list-inside list-disc">
            <li>Built pipelines integrating internal and vendor data, cutting spend forecast latency from 168 to 24 hours</li>
            <li>Managed data for a $50M iPhone XR development build budget and identified $1M in fraudulent invoices</li>
          </ul>
        </>
      ),
    },
  ],
  skills: [
    "Python",
    "SQL",
    "PyTorch",
    "Hugging Face Transformers",
    "LLM Agents",
    "LLM Evaluation",
    "Embeddings & Retrieval",
    "Recommender Systems",
    "Experimentation & Causal Inference",
    "Training Data Quality",
    "Spark",
    "dbt",
    "Airflow/Dagster",
    "AWS",
    "GCP",
    "TypeScript/React",
  ],
  // `kind` groups projects on the landing page; `onResume` selects the resume subset.
  // `image` is optional: cards without one show an icon tile instead.
  // `launch` is an optional Product Hunt link.
  // `link` is optional: leave it out for private projects.
  projects: [
    {
      title: "What Companies Use",
      image: "/projects/what-companies-use.jpg",
      year: "2026",
      kind: "applied",
      onResume: true,
      techStack: ["Web Crawling", "LLM Validation", "Entity Resolution", "Postgres"],
      description:
        "Which tools 26,000+ companies use, with a public source for every entry. Crawls customer stories and subprocessor lists, checks disclosures with an LLM, and merges duplicate tool names at 99.5% precision and 89% recall on 479 labels.",
      link: {
        label: "Live app",
        href: "https://whatcompaniesuse.com",
      },
      launch: "https://www.producthunt.com/products/what-companies-use",
      source: "https://github.com/nazihkalo/yc_search/tree/main/sites/stack",
    },
    {
      title: "YC Search",
      image: "/projects/yc-search.jpg",
      year: "2026",
      kind: "applied",
      onResume: true,
      techStack: ["Embeddings", "RAG", "Postgres", "TypeScript"],
      description:
        "Semantic and faceted search over Y Combinator companies. Crawls each company's site, embeds the content and answers questions with source links.",
      link: {
        label: "Live app",
        href: "https://ycsearch.com",
      },
      source: "https://github.com/nazihkalo/yc_search",
    },
    {
      title: "Agentic Trading Terminal",
      image: "/projects/trading-terminal.jpg",
      year: "2026",
      kind: "applied",
      onResume: true,
      techStack: ["LLM Agents", "Tool Calling", "Generative UI", "Next.js"],
      description:
        "Chat-first terminal for on-chain trading. An agent with 13 tools answers with live charts, news and trade tickets. It can't trade by itself: only the user's wallet can sign.",
      link: {
        label: "Live app",
        href: "https://terminal.nazih.fyi",
      },
      source: "https://github.com/nazihkalo/agentic-trading-terminal",
    },
    {
      title: "TabPFN for Google Sheets",
      image: "/projects/tabpfn-sheets.jpg",
      year: "2026",
      kind: "applied",
      onResume: true,
      techStack: ["Foundation Models", "Tabular ML", "Apps Script"],
      description:
        "An add-on that runs classification and regression inside a spreadsheet, using Prior Labs' pre-trained foundation model for tabular data.",
      link: {
        label: "Demo video",
        href: "https://www.youtube.com/watch?v=cFP1T_3isxo",
      },
      source: "https://github.com/nazihkalo/tabpfn-gsheets-addon",
    },
    {
      title: "Sell This Pen",
      year: "2026",
      kind: "applied",
      onResume: false,
      techStack: ["LLM Simulation", "Prompt Optimization", "Python"],
      description:
        "Evolves a 140-character sales pitch against a panel of 15 simulated buyers, ranking candidates by median willingness to pay.",
      link: {
        label: "Code",
        href: "https://github.com/nazihkalo/sell_this_pen",
      },
    },
    {
      title: "NFT Recommendation Engine",
      year: "2022",
      kind: "applied",
      onResume: false,
      techStack: ["Recommenders", "Collaborative Filtering", "Python"],
      description:
        "Collaborative filtering over on-chain trading history, built at CyberConnect.",
      link: {
        label: "Write-up",
        href: "https://cyberconnect.hashnode.dev/cyberconnects-nft-recommendation-engine-1",
      },
    },
    {
      title: "Financial News Sentiment",
      image: "/projects/financial-sentiment.jpg",
      year: "2020",
      kind: "training",
      onResume: true,
      techStack: ["BERT", "PyTorch", "Fine-tuning"],
      description:
        "Fine-tuned BERT on Financial PhraseBank. Reached 85% accuracy and 0.84 macro F1 on 969 held-out sentences.",
      link: {
        label: "Code",
        href: "https://github.com/nazihkalo/Transformers_FinancialNews_Sentiment",
      },
    },
    {
      title: "Deep RL for Ms. Pac-Man",
      image: "/projects/pacman-rl.jpg",
      year: "2020",
      kind: "training",
      onResume: true,
      techStack: ["Reinforcement Learning", "DQN", "Keras"],
      description:
        "Trained Atari agents with Double DQN, prioritized experience replay and noisy network layers.",
      link: {
        label: "Code",
        href: "https://github.com/nazihkalo/Reinforcement_Learning_Pacman",
      },
    },
    {
      title: "Steel Defect Detection",
      image: "/projects/steel-defects.jpg",
      year: "2020",
      kind: "training",
      onResume: true,
      techStack: ["Computer Vision", "U-Net", "Transfer Learning"],
      description:
        "Segments and classifies surface defects on steel sheets with a U-Net and a pre-trained ResNet-34 encoder.",
      link: {
        label: "Code",
        href: "https://github.com/nazihkalo/steel_defect_detection",
      },
    },
    {
      title: "Semantic Scholar Graph",
      image: "/projects/semantic-scholar.jpg",
      year: "2020",
      kind: "training",
      onResume: true,
      techStack: ["Spark", "Word Embeddings", "Graphs"],
      description:
        "Group project on a corpus of about 175M papers: citation graph, title embeddings and models of what gets a paper cited.",
      link: {
        label: "Code",
        href: "https://github.com/nazihkalo/Semantic-Scholar-PySpark",
      },
    },
    {
      title: "Beirut Standoff",
      image: "/projects/beirut-standoff.jpg",
      year: "2026",
      kind: "game",
      onResume: true,
      techStack: ["three.js", "JavaScript", "OpenStreetMap", "Cloudflare Workers"],
      description:
        "A 3D browser game on the real streets of central Beirut, built from open map data. A fictional standoff inspired by the December 2026 protests.",
      link: {
        label: "Play game",
        href: "https://beirutstandoff.app",
      },
      source: "https://github.com/nazihkalo/beirut-standoff",
    },
  ],
} as const;
