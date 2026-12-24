export const categories = {
  ai: "AI & ML",
  data: "Data & Analytics",
  systems: "Full-stack & Systems",
} as const;
export type Category = keyof typeof categories;
export type Project = {
  slug: string;
  title: string;
  summary: string;
  categories: Category[];
  stack: string[];
  repository: string;
  repositoryAvailable?: boolean;
  collaboration: "team" | "unconfirmed";
  extraLinks?: { label: string; url: string }[];
  featuredOrder?: number;
  caseStudy?: boolean;
  discipline?: string;
  coverAlt: string;
  preview?: { src: string; alt: string; width: number; height: number; small?: string };
};

// Illustrative artwork is separate from the actual product screenshots and charts.
export function projectCoverPath(slug: string, small = false) {
  return "/covers/" + slug + (small ? "-720" : "") + ".webp";
}

export const projects: Project[] = [
  {
    slug: "rural-healthcare",
    coverAlt: "A winding dirt road through fields leads to a rural clinic and an ambulance.",
    title: "Rural Healthcare Access Gap Mapper",
    summary:
      "Mapping gaps in staffing, facilities and travel access across rural India to help planners compare districts.",
    categories: ["data", "systems"],
    stack: ["Python", "Streamlit", "Plotly", "SQLite", "pandas"],
    repository: "https://github.com/Har-dik25/Rural-Healthcare-Access-Gap",
    collaboration: "unconfirmed",
    featuredOrder: 1,
    discipline: "Geospatial analytics",
    preview: {
      src: "/figures/rural-healthcare.svg",
      alt: "District centroids from the project dataset, shaded by Access Gap Index.",
      width: 740,
      height: 430,
    },
  },
  {
    slug: "samvidhan-ai",
    coverAlt:
      "Brass scales beside leather-bound law books, with the Indian flag in the background.",
    title: "Samvidhan AI",
    summary:
      "Find passages in Indian law with hybrid search and trace each excerpt back to its source.",
    categories: ["ai", "systems"],
    stack: [
      "Python",
      "FastAPI",
      "React",
      "Vite",
      "ChromaDB",
      "BM25",
      "Sentence-Transformers",
      "SQLite",
    ],
    repository: "https://github.com/Har-dik25/Samvidhan_AI",
    collaboration: "unconfirmed",
    featuredOrder: 2,
    discipline: "Information retrieval",
    preview: {
      src: "/screens/precedents.webp",
      small: "/screens/precedents-720.webp",
      alt: "Samvidhan AI’s precedent graph with connected case nodes and a detail panel for the selected case.",
      width: 1440,
      height: 900,
    },
  },
  {
    slug: "medinote",
    coverAlt: "A stethoscope and pen on a clipboard in a sunlit clinic.",
    title: "MediNote",
    summary:
      "Review a draft clinical note alongside a consultation transcript in this documentation prototype.",
    categories: ["ai", "systems"],
    stack: ["React", "Vite", "FastAPI", "LangChain", "ChromaDB", "Whisper", "Llama 3"],
    repository: "https://github.com/Har-dik25/MediNote",
    collaboration: "unconfirmed",
    featuredOrder: 3,
    discipline: "Clinical documentation",
    preview: {
      src: "/screens/draft.webp",
      small: "/screens/draft-720.webp",
      alt: "MediNote’s synthetic example with a transcript beside an unapproved draft in four sections.",
      width: 1440,
      height: 900,
    },
  },
  {
    slug: "zippto-night-owl",
    coverAlt: "A scooter rider carrying an orange delivery bag on a wet street at night.",
    title: "Zippto Night Owl",
    summary:
      "Compare free delivery with a ₹25 fee across 42,000 assigned users. Orders rose 14.9%, while night contribution fell ₹12.48 per user.",
    caseStudy: true,
    discipline: "Product analytics",
    categories: ["data"],
    stack: ["SQL", "DuckDB", "Python", "Streamlit", "Plotly"],
    repository: "https://github.com/Har-dik25/zippto-night-owl-analytics",
    collaboration: "unconfirmed",
    preview: {
      src: "/figures/zippto-night-owl.svg",
      alt: "The estimated order increase falls from 29 per 1,000 users in week one to nearly zero by week eight.",
      width: 740,
      height: 430,
    },
  },
  {
    slug: "appointment-attendance",
    coverAlt: "One orange chair among empty green seats in a clinic waiting room.",
    title: "Appointment attendance",
    summary:
      "Evaluate missed appointments on 16,579 held-out records from Brazil and explore the trade-off between precision and recall.",
    caseStudy: true,
    discipline: "Applied machine learning",
    categories: ["ai", "data"],
    stack: ["Python", "scikit-learn", "pandas", "Streamlit"],
    repository: "https://github.com/Har-dik25/Hospital-Appointment-No-Show-Prediction",
    collaboration: "unconfirmed",
    preview: {
      src: "/figures/appointment-attendance.svg",
      alt: "Held-out appointments grouped by attendance and model flag.",
      width: 740,
      height: 430,
    },
  },
  {
    slug: "fake-news-detection",
    coverAlt: "A magnifying glass enlarges a crowd photograph in a newspaper.",
    preview: {
      src: "/figures/fake-news-detection.svg",
      alt: "An example of attention weights across words in a headline.",
      width: 740,
      height: 430,
    },
    title: "TruthLens AI",
    caseStudy: true,
    discipline: "Sequence modelling",
    summary: "Compare linguistic cues and contextual embeddings in a news classification model.",
    categories: ["ai"],
    stack: ["PyTorch", "BERT", "BiLSTM", "NLTK", "scikit-learn", "FastAPI", "Docker"],
    repository: "https://github.com/Har-dik25/Fake-News-Detection-System",
    collaboration: "unconfirmed",
  },
  {
    slug: "shopwave-agent",
    coverAlt: "A customer support headset around a parcel on a warehouse conveyor.",
    title: "ShopWave",
    summary: "Route support tickets through rules, tool calls and a reviewable decision log.",
    categories: ["systems"],
    stack: ["Python 3.10+", "ThreadPoolExecutor", "threading", "Concurrency"],
    repository: "https://github.com/Har-dik25/ShopWave_Autonomous_Support_Resolution_Agent",
    collaboration: "unconfirmed",
  },
  {
    slug: "market-sentiment",
    coverAlt: "A financial newspaper in front of a market price chart.",
    title: "Algorithmic Market Sentiment Platform",
    summary:
      "Compare financial news embeddings with price movements in a searchable research console.",
    categories: ["data", "ai"],
    stack: [
      "Python",
      "FastAPI",
      "Qdrant",
      "SentenceTransformers",
      "scikit-learn",
      "Next.js",
      "Docker",
    ],
    repository:
      "https://github.com/Har-dik25/Algorithmic-Market-Sentiment-News-Vector-Correlation-Platform",
    collaboration: "unconfirmed",
  },
  {
    slug: "ocr-studio",
    coverAlt: "A scanner casts a blue beam across a printed page.",
    preview: {
      src: "/figures/ocr-studio.svg",
      alt: "A document sample and the text extracted from it.",
      width: 740,
      height: 430,
    },
    title: "OCR Studio",
    caseStudy: true,
    discipline: "Document processing",
    summary: "Extract text from images locally and export the results as structured JSON.",
    categories: ["ai", "systems"],
    stack: ["Python", "Flask", "OpenCV", "Tesseract OCR", "Pillow", "NumPy"],
    repository: "https://github.com/Har-dik25/OCR-Studio-Offline-Image-to-JSON-Web-App",
    collaboration: "unconfirmed",
  },
  {
    slug: "hitcast-spotify",
    coverAlt: "A turntable stylus on the grooves of a bright orange vinyl record.",
    title: "HitCast",
    summary: "Explore how Spotify audio features relate to a track’s popularity using regression.",
    categories: ["data", "ai"],
    stack: ["Python", "Machine Learning", "Regression", "Spotify API"],
    repository: "https://github.com/Har-dik25/HitCast-Spotify-Track-Popularity-Predictor",
    collaboration: "unconfirmed",
  },
  {
    slug: "transport-delay",
    coverAlt: "A city bus at a red light on a rainy New York street.",
    title: "TransitAI",
    summary:
      "Explore how weather and events affect predicted delays in simulated New York bus trips.",
    categories: ["data", "ai"],
    stack: ["Python", "Streamlit", "scikit-learn", "Plotly", "pandas", "SHAP"],
    repository: "https://github.com/Har-dik25/Public-Transport-Delays-with-Weather-Events",
    collaboration: "unconfirmed",
  },
  {
    slug: "hrms",
    coverAlt: "An employee badge at a contactless office entrance.",
    title: "Nexus HR Core",
    summary: "Manage attendance, leave requests and employee records in role-specific workspaces.",
    categories: ["systems"],
    stack: [
      "FastAPI",
      "Supabase",
      "PostgreSQL",
      "JWT",
      "Docker",
      "React",
      "Vite",
      "Tailwind",
      "Recharts",
    ],
    repository: "https://github.com/Har-dik25/hrms-backend",
    collaboration: "unconfirmed",
    extraLinks: [
      {
        label: "Backend",
        url: "https://github.com/Har-dik25/hrms-backend",
      },
      {
        label: "Frontend",
        url: "https://github.com/Har-dik25/hrms-frontend",
      },
    ],
  },
  {
    slug: "ums-replica",
    coverAlt: "Students crossing a courtyard toward a red brick university building.",
    title: "CampusFlow",
    summary: "A university management system for course records, timetables and student services.",
    categories: ["systems"],
    stack: ["React", "Vite", "FastAPI", "Supabase", "PostgreSQL", "JWT", "SQLite"],
    repository: "https://github.com/Har-dik25/UMS-replica",
    collaboration: "unconfirmed",
  },
  {
    slug: "ai-traffic-congestion",
    coverAlt: "An overhead view of queued traffic and open lanes at a city intersection.",
    title: "AI Traffic Congestion Analysis",
    summary:
      "Explore historical traffic patterns and predict congestion levels with a cloud-based model.",
    categories: ["ai", "data"],
    stack: ["Python", "Amazon EC2", "AWS Lambda", "Matplotlib", "Seaborn", "Flask", "TOMTOM API"],
    repository: "https://github.com/Har-dik25/AI-Traffic-Congestion-Analysis",
    collaboration: "team",
  },
  {
    slug: "gemini-ocr-azure",
    coverAlt: "Sheets of paper floating above a folder against a blue sky.",
    title: "Gemini OCR on Azure",
    summary:
      "Extract text from images and PDFs through a serverless document-processing interface.",
    categories: ["ai", "systems"],
    stack: ["Azure Functions", "Google Gemini", "HTML5", "Tailwind CSS", "JavaScript", "REST"],
    repository: "https://github.com/vansharora156/Gemini-Ocr-Azure",
    collaboration: "team",
  },
  {
    slug: "solar-forecasting",
    coverAlt: "Sunlight breaking through storm clouds above a field of solar panels.",
    preview: {
      src: "/figures/solar-forecasting.svg",
      alt: "Hourly solar radiation and a baseline based on the previous hour.",
      width: 740,
      height: 430,
    },
    title: "Solar Power Generation Forecasting",
    caseStudy: true,
    discipline: "Time series",
    summary:
      "Estimate solar generation using weather, time features and an ensemble of regression models.",
    categories: ["ai", "data"],
    stack: ["Python", "scikit-learn", "XGBoost", "LightGBM", "pandas", "NumPy", "Streamlit"],
    repository: "https://github.com/LeviAckermanZ9/solar-power-generation-forecasting",
    collaboration: "team",
  },
  {
    slug: "genai-doc-demistifier",
    coverAlt: "A yellow ribbon marks a passage in a thick stack of reports.",
    repositoryAvailable: false,
    title: "GenAI Document Demystifier",
    summary: "Explore dense documents through summarization and question answering.",
    categories: ["ai"],
    stack: ["Google GenAI", "Generative AI", "RAG", "Python", "Document AI"],
    repository: "https://github.com/JXPJXT/GoogleGenAiExchange-GenAI-Document-Demistifier",
    collaboration: "team",
  },
  {
    slug: "kaggle-backpack",
    coverAlt: "An orange backpack with a price tag alongside green and navy models.",
    title: "Kaggle Backpack Price Prediction",
    summary: "Compare engineered features and regression models for tabular price prediction.",
    categories: ["data", "ai"],
    stack: ["Python", "pandas", "NumPy", "scikit-learn", "XGBoost", "Matplotlib", "Seaborn"],
    repository: "https://github.com/JXPJXT/Kaggle-Backpack-Prediction-Challenge",
    collaboration: "team",
  },
];
export const selectedWork = projects
  .filter((project) => project.featuredOrder)
  .sort((a, b) => a.featuredOrder! - b.featuredOrder!);

export const caseStudies = projects.filter((p) => p.featuredOrder || p.caseStudy);
