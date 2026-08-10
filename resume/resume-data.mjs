const shared = {
  name: "Jean Savary",
  email: "jeansvy@gmail.com",
  linkedin: "linkedin.com/in/jean-savary-806681131",
  skills: {
    backend:
      "React, TypeScript, Next.js, Node.js, NestJS, Python, FastAPI, REST APIs, GraphQL, Webhooks",
    ai: "LangChain, Langfuse, OpenRouter, LLM prompting and evaluation, embeddings, RAG, agent orchestration",
    cloud:
      "AWS (EC2, S3, Lambda, RDS, EKS), Docker, Kubernetes, CI/CD, Vercel, Supabase, third-party API integration",
    data: "Elasticsearch, PostgreSQL, Redis, MongoDB, ChromaDB, Airflow, Celery, ETL pipelines, real-time processing",
  },
  otherWork: [
    ["Backend Engineer Python", "MARBL", "July 2021 – October 2022"],
    ["Lead Teacher Data Science", "Le Wagon", "June 2021 – December 2021"],
    ["Data Engineer", "Stealth", "January 2021 – March 2022"],
    ["Data Scientist & Backend Engineer", "Innov-Training", "July 2020 – December 2020"],
    ["CTO", "Bouge", "June 2020 – March 2021"],
    ["Data Analyst Operations", "MoovOne", "September 2021 – November 2021"],
  ],
};

export const resumes = {
  en: {
    ...shared,
    title:
      "Full-Stack Engineer & AI Builder | Python, React, TypeScript, Node.js",
    location: "Madrid, Spain",
    trilingual: "Trilingual",
    summary:
      "Full-Stack Engineer with 6+ years building and shipping AI-powered products from zero to production. Two-time founder with deep experience across the entire stack — React, TypeScript, Node.js, and Python — combined with hands-on AI/ML expertise including LLM integration, prompt engineering, NLP, and embeddings. Proven track record of working directly with customers, rapidly iterating on solutions, and owning end-to-end delivery in fast-paced, high-autonomy environments. Thrive at the intersection of technical development and customer impact.",
    labels: {
      skills: "Technical Skills",
      backend: "Full-Stack Development",
      ai: "AI/ML & LLMs",
      cloud: "Cloud, DevOps & Integrations",
      data: "Databases & Data Engineering",
      experience: "Professional Experience",
      other: "Other Experience",
      education: "Education",
      languages: "Languages",
      stack: "Stack",
    },
    experiences: [
      {
        page: 1,
        title: "Lead AI Engineer",
        date: "March 2026 – Present",
        company: "Collective.work • AI-native Recruiting Platform • Remote (Employee)",
        bullets: [
          "Own the end-to-end design, development, and maintenance of the recruiter AI agent",
          "Transform hiring needs into agent plans with hard filters and scored candidate evaluation criteria",
          "Build iterative Elasticsearch retrieval that refines queries based on candidate quality",
          "Deliver curated shortlists with AI analysis explaining each candidate's fit",
          "Build a conversational agent with a feedback loop over previously returned candidates",
          "Turn user feedback into product features and optimize every stage of the multi-step agent",
        ],
        outcomes: [
          "Reduced LLM costs by ~50% and made candidate search 1.5× faster",
          "Built an evaluation platform, launched 2 major agent versions, and increased customer satisfaction by 20%",
        ],
        stack:
          "TypeScript, NestJS, Elasticsearch, PostgreSQL, AWS, Kubernetes, OpenRouter, LLMs, Langfuse, LangChain, Docker, React, GraphQL, GitHub, Datadog",
      },
      {
        page: 1,
        title: "Co-founder & Full-Stack Engineer",
        date: "April 2025 – Present",
        company: "HoptyCV • AI-Powered SaaS Platform",
        bullets: [
          "Built end-to-end SaaS platform from scratch: React/Next.js frontend and FastAPI backend for AI-driven skills portfolio generation",
          "Designed and deployed LLM-powered AI agents using LangChain for CV parsing, semantic skills extraction, and intelligent job matching",
          "Implemented advanced prompt engineering pipelines with OpenAI, Perplexity, and Anthropic APIs, iterating on accuracy and latency",
          "Built a voice-to-text resume editing feature using real-time transcription and LLM processing",
          "Built robust API integrations and asynchronous agent orchestration with Celery and Airflow for batch processing at scale",
          "Shipped features iteratively from direct customer feedback, from onboarding flows to PDF generation",
          "Owned the full product lifecycle: architecture, development, deployment, and customer delivery",
        ],
        stack:
          "React, Next.js, TypeScript, Python, FastAPI, LangChain, PostgreSQL, Redis, Celery, Airflow, AWS, Docker, OpenAI/Claude APIs, Voice AI, Supabase",
      },
      {
        page: 2,
        title: "Co-founder & Full-Stack Engineer",
        date: "September 2024 – March 2025",
        company: "Reevu • AI-Powered YouTube Analytics CRM",
        bullets: [
          "Shipped a full-stack analytics platform from concept to production: React dashboards and Python backend",
          "Integrated the YouTube API for real-time ingestion of video metrics and comments across thousands of channels",
          "Built ML models for sentiment analysis and an NLP pipeline with vectorization for audience segmentation using LlamaIndex",
          "Designed and managed REST APIs, webhooks, and third-party integrations for seamless data flow",
          "Worked directly with early users to iterate on features and prioritize high-impact solutions under tight deadlines",
          "Managed backend infrastructure, AI features, frontend dashboards, and customer onboarding in parallel",
        ],
        stack:
          "React, TypeScript, Next.js, Python, FastAPI, LlamaIndex, PostgreSQL, Redis, OpenAI API, NLP (spaCy), AWS, Docker, Celery",
      },
      {
        page: 2,
        title: "Chief Technology Officer (CTO)",
        date: "April 2024 – December 2024",
        company: "Seeqle • AI Candidate Sourcing • Paris (Remote)",
        bullets: [
          "Led a full technical overhaul: migrated the frontend from Angular to React/Next.js and rebuilt the backend microservices architecture",
          "Built an LLM-powered Airflow, LangChain, and OpenAI pipeline for automated CV parsing, entity extraction, and skills scoring",
          "Delivered major performance gains: CV processing from 30s to 2s and API latency from 5s to 500ms",
          "Managed cross-functional teams of 5–6 engineers across architecture, code reviews, sprint planning, and customer delivery",
          "Owned API design and third-party integrations with external HR platforms and data providers",
          "Drove product strategy and the technical roadmap alongside the CEO and product stakeholders",
        ],
        stack:
          "React, Next.js, TypeScript, Python, FastAPI, LangChain, PostgreSQL, Redis, Airflow, OpenAI API, Railway, AWS, Docker, Kubernetes",
      },
      {
        page: 2,
        title: "AI/ML Engineer (Freelance)",
        date: "March 2024 – June 2024",
        company: "Animaj • Media & Entertainment",
        bullets: [
          "Deployed an AI-powered video analysis system processing 50K+ videos with custom embeddings and vector search",
          "Built the end-to-end ML pipeline: video ingestion, frame extraction, vector encoding, and similarity search",
          "Worked directly with the client to scope requirements, iterate on prototypes, and deliver a production-ready solution",
          "Designed distributed processing on AWS for scalable, cost-efficient batch operations",
        ],
        stack:
          "Python, OpenCV, Embeddings, Pinecone, ChromaDB, AWS (S3, EC2), NumPy, Pandas, Scikit-learn",
      },
      {
        page: 2,
        title: "Team Leader | Full-Stack & Data Engineering",
        date: "December 2022 – September 2024",
        company: "Diagoriente",
        bullets: [
          "Led a team of 4 engineers building a full-stack platform for professional skills matching and recommendation",
          "Developed microservices with FastAPI and Django, an ArangoDB graph database, and ML-based APIs",
          "Collaborated with product, design, and stakeholders to define and ship features iteratively",
          "Mentored junior engineers on best practices, code quality, and agile delivery",
        ],
      },
      {
        page: 3,
        title: "Data Scientist & Full-Stack Developer",
        date: "September 2018 – March 2020",
        company: "Evaneos • Travel Tech",
        bullets: [
          "Built an NLP-powered tagging system for automated text classification of travel project data",
          "Developed an internal reporting platform with Flask and React and delivered analyses for sales, marketing, and product teams",
          "Created ML models for session scoring, pricing optimization, and customer clustering",
          "Trained non-technical stakeholders on SQL, BigQuery, and Python, bridging technical and business domains",
        ],
        stack:
          "Python, Flask, React, BigQuery, Scikit-learn, NLP, Dask, Google Analytics",
      },
    ],
    otherWork: [
      ["Full-Stack Engineer", "MARBL", "July 2021 – October 2022"],
      ["Lead Teacher Data Science & Python", "Le Wagon", "June 2021 – December 2021"],
      ["Data Engineer", "Stealth Startup", "January 2021 – March 2022"],
    ],
    education: [
      ["Engineering Degree – Computer Science & Digital Technologies", "IMT Atlantique", "2017 – 2020"],
      ["Master of Science – Computer Science", "École Polytechnique de Montréal", "2018"],
    ],
    languages: "French (Native)   •   English (Professional)   •   Spanish (Professional)",
    languageItems: [
      "🇫🇷 French (Native, C2)",
      "🇺🇸 English (Professional, C1)",
      "🇪🇸 Spanish (Professional, B2)",
    ],
  },
  fr: {
    ...shared,
    title:
      "Lead AI Engineer & Full-Stack AI Builder | TypeScript, Python, React, Node.js",
    location: "Madrid, Espagne",
    trilingual: "Trilingue",
    summary:
      "Lead AI Engineer et double fondateur avec plus de 6 ans d'expérience dans la conception et la mise en production de produits alimentés par l'IA. Expertise approfondie en TypeScript, React, Node.js et Python, ainsi qu'en agents LLM, frameworks d'évaluation, recherche de candidats, NLP et embeddings. Habitué à travailler directement avec les clients, à itérer rapidement sur leurs retours et à piloter la livraison de bout en bout dans des environnements très autonomes.",
    labels: {
      skills: "Compétences Techniques",
      backend: "Développement Full-Stack",
      ai: "IA/ML & LLMs",
      cloud: "Cloud, DevOps & Intégrations",
      data: "Bases de données & Data Engineering",
      experience: "Expérience Professionnelle",
      other: "Autres Expériences",
      education: "Formation",
      languages: "Langues",
      stack: "Stack",
    },
    experiences: [
      {
        page: 1,
        title: "Lead AI Engineer",
        date: "Mars 2026 – Présent",
        company: "Collective.work • Plateforme de recrutement AI-native • Remote (Employé)",
        bullets: [
          "Responsable de bout en bout de la conception, du développement et de la maintenance de l'agent IA recruteur",
          "Transforme les besoins de recrutement en plans d'action, filtres stricts et critères d'évaluation scorés",
          "Construit une recherche Elasticsearch itérative affinant les requêtes selon la qualité des candidats",
          "Fournit des sélections de profils avec une analyse IA expliquant l'adéquation de chaque candidat",
          "Développe un agent conversationnel avec boucle de feedback sur les candidats déjà proposés",
          "Transforme les retours utilisateurs en fonctionnalités et optimise chaque étape de l'agent",
        ],
        outcomes: [
          "Réduction des coûts LLM d'environ 50% et recherche de candidats 1,5× plus rapide",
          "Création d'une plateforme d'évaluation, lancement de 2 versions majeures et hausse de 20% de la satisfaction client",
        ],
        stack:
          "TypeScript, NestJS, Elasticsearch, PostgreSQL, AWS, Kubernetes, OpenRouter, LLMs, Langfuse, LangChain, Docker, React, GraphQL, GitHub, Datadog",
      },
      {
        page: 1,
        title: "Co-fondateur & Lead Data Engineer",
        date: "Avril 2025 – Présent",
        company: "HoptyCV • Plateforme SaaS • Remote",
        bullets: [
          "Développement d'une solution IA de génération automatique de dossiers de compétences",
          "Architecture FastAPI avec agents pour parsing de CV, extraction et scoring de compétences",
          "Construction d'un pipeline ETL à grande échelle et d'un système de templates PDF dynamiques",
          "Intégration de LLMs pour analyse sémantique, matching et adaptation aux offres d'emploi",
        ],
        stack:
          "Python, FastAPI, PostgreSQL, Redis, Celery, Airflow, AWS, Docker, APIs LLM, Supabase",
      },
      {
        page: 2,
        title: "Co-fondateur & Backend Engineer",
        date: "Septembre 2024 – Mars 2025",
        company: "Reevu • CRM pour créateurs YouTube • Remote",
        bullets: [
          "Conception et développement du backend d'une plateforme d'analytics vidéo YouTube",
          "Construction d'une ingestion ETL temps réel des commentaires et métriques YouTube",
          "Développement de modèles ML pour analyse de sentiment et extraction d'insights",
          "Optimisation de PostgreSQL pour des requêtes sur des millions de commentaires",
          "Création d'un pipeline NLP de segmentation d'audience par vectorisation et clustering",
        ],
        stack:
          "Python, FastAPI, PostgreSQL, Redis, OpenAI API, Embeddings, NLP, AWS, Docker, Celery",
      },
      {
        page: 2,
        title: "Chief Technology Officer (CTO)",
        date: "Avril 2024 – Décembre 2024",
        company: "Seeqle • Sourcing de candidats par IA • Paris (Remote)",
        bullets: [
          "Pilotage d'une refonte complète du backend et de l'architecture microservices",
          "Conception d'une base de données de personas optimisée pour la recherche de candidats",
          "Pipeline Airflow pour parsing de CV, extraction d'entités et scoring de compétences par LLM",
          "Encadrement des équipes Backend et Data (2–3 personnes chacune), architecture et code reviews",
          "Réduction du traitement des CV de 30s à 2s et de la latence API de 5s à 500ms",
        ],
        stack:
          "Python, FastAPI, PostgreSQL, Redis, Airflow, OpenAI, Railway, AWS, Docker, Kubernetes",
      },
      {
        page: 2,
        title: "Data Scientist & Backend Engineer",
        date: "Mars 2024 – Juin 2024",
        company: "Animaj • Audiovisuel • Paris (Freelance)",
        bullets: [
          "Pipeline vidéo de détection d'épisodes sur environ 50K compilations",
          "Développement d'embeddings visuels personnalisés et d'un système de classification intelligent",
          "Stockage distribué et recherche de similarité avec AWS S3 et ChromaDB",
          "Déploiement et orchestration du traitement distribué sur AWS EC2",
        ],
        stack:
          "Python, OpenCV, Embeddings, ChromaDB, AWS, Pytube, NumPy, Pandas, Scikit-learn",
      },
      {
        page: 2,
        title: "Team Leader | Data Science & Backend Python",
        date: "Décembre 2022 – Septembre 2024",
        company: "Diagoriente • Paris",
        bullets: [
          "Management d'une équipe de 4 data scientists/engineers sur des projets backend Python et ML",
          "Développement de microservices avec FastAPI et Django",
          "Création d'une base de données graphe ArangoDB pour les compétences professionnelles",
          "Conception d'APIs REST pour un moteur de recommandation basé sur le ML",
        ],
      },
      {
        page: 3,
        title: "Data Scientist",
        date: "Septembre 2018 – Mars 2020",
        company: "Evaneos • Région de Paris",
        bullets: [
          "Création d'un outil de taggage NLP automatique pour les données de projets de voyage",
          "Analyses pour les équipes vente, marketing, acquisition et produit",
          "Développement d'une plateforme de reporting, d'un scoring de sessions et de modèles de pricing",
          "Analyses de clustering clients/destinations et études de causalité",
          "Formation de l'équipe Data à SQL, BigQuery et Python",
        ],
        stack:
          "Python, Flask, BigQuery, Jupyter, Scikit-learn, NLP, Dask, Google Analytics",
      },
    ],
    otherWork: [
      ["Backend Engineer Python", "MARBL", "Juillet 2021 – Octobre 2022"],
      ["Lead Teacher Data Science", "Le Wagon", "Juin 2021 – Décembre 2021"],
      ["Data Engineer", "Stealth", "Janvier 2021 – Mars 2022"],
      ["Data Scientist & Backend Engineer", "Innov-Training", "Juillet 2020 – Décembre 2020"],
      ["CTO", "Bouge", "Juin 2020 – Mars 2021"],
      ["Data Analyst Operations", "MoovOne", "Septembre 2021 – Novembre 2021"],
    ],
    education: [
      ["Diplôme d'Ingénieur – Computer Science", "IMT Atlantique", "2017 – 2020"],
      ["Master of Science – Computer Science", "École Polytechnique de Montréal", "2018"],
    ],
    languages: "Français (Natif)   •   Anglais (Professionnel)   •   Espagnol (Professionnel)",
    languageItems: [
      "🇫🇷 Français (Natif, C2)",
      "🇺🇸 Anglais (Professionnel, C1)",
      "🇪🇸 Espagnol (Professionnel, B2)",
    ],
  },
};
