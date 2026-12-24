export const tracks = [
  {
    slug: "ai",
    category: "ai",
    label: "AI & ML",
    title: "AI & ML engineering",
    summary:
      "I work on search and review tools that let people inspect what a model used and correct what it missed.",
    projects: ["samvidhan-ai", "appointment-attendance", "medinote"],
    skills: ["Retrieval", "FastAPI", "Python"],
    job: 0,
    certs: [0, 1],
    cv: 0,
  },
  {
    slug: "analytics",
    category: "data",
    label: "Data analytics",
    title: "Data analytics",
    summary:
      "I use SQL, forecasts and visual comparisons to show when the same headline number hides two different problems.",
    projects: ["zippto-night-owl", "rural-healthcare", "solar-forecasting"],
    skills: ["SQL", "Forecasting", "Python"],
    job: 1,
    certs: [1, 3],
    cv: 1,
  },
  {
    slug: "engineering",
    category: "systems",
    label: "Data engineering",
    title: "Data engineering",
    summary:
      "I build repeatable paths from source documents and raw tables to searchable collections, reusable indicators and dashboards.",
    projects: ["rural-healthcare", "zippto-night-owl", "samvidhan-ai"],
    skills: ["SQL", "Python", "Retrieval"],
    job: 0,
    certs: [1, 0],
    cv: null,
  },
];
export const skills = [
  {
    name: "Python",
    example:
      "Calculate the gap components and load the district tables before the dashboard reads them.",
    project: "rural-healthcare",
    also: "ocr-studio",
    job: 0,
    proof: "Python on HackerRank",
    href: "https://www.hackerrank.com/profile/har-dik25",
  },
  {
    name: "SQL",
    example:
      "Rank travel times across districts and reuse the same percentile in each dashboard view.",
    project: "rural-healthcare",
    also: "zippto-night-owl",
    job: 1,
    proof: "SQL on HackerRank",
    href: "https://www.hackerrank.com/profile/har-dik25",
  },
  {
    name: "Retrieval",
    example: "Combine term and semantic rankings, then keep a direct path to the original passage.",
    project: "samvidhan-ai",
    also: "medinote",
    job: 0,
    cert: 0,
  },
  {
    name: "FastAPI",
    example: "Pass a draft from a backend service to an editable review interface.",
    project: "medinote",
    also: "samvidhan-ai",
    job: 0,
  },
  {
    name: "Forecasting",
    example:
      "Compare hourly solar inputs with a one-day baseline before interpreting ensemble metrics.",
    project: "solar-forecasting",
    also: "rural-healthcare",
    job: 1,
    cert: 1,
  },
  {
    name: "React",
    example: "Let readers switch between a precedent graph and an individual case summary.",
    project: "samvidhan-ai",
    also: "medinote",
    job: 0,
    cert: 2,
  },
];
export const details: Record<
  string,
  {
    contribution?: { text: string; sha: string };
    revision: string;
    date: string;
    role: string;
    problem: string;
    method: string;
    limit: string;
    file: string;
    code: string;
    read: string;
    question: string;
  }
> = {
  "zippto-night-owl": {
    revision: "b7803361daac5ebdfa65fdcc6fc69e0f894ca568",
    date: "Dec 2026",
    role: "India AI Open · Round 2",
    problem:
      "Would grocery customers order often enough after midnight to cover the cost of waiving a ₹25 delivery fee?",
    method:
      "I joined orders to the assignment list in DuckDB. That kept all 42,000 assigned users in the experiment, including those who never ordered. I then compared order frequency and contribution margin across the two groups over eight weeks.",
    contribution: {
      text: "I built the dashboard and reconciled its results with the source files. I also documented a calculation that excluded customers with no orders and showed how correcting the denominator changed the answer.",
      sha: "533453bd68efddba271de0353967187769f7e4fe",
    },
    file: "answers.sql#L23-L25",
    code: "WITH a AS (SELECT avg(freq) FILTER(experiment_group='free_delivery') AS f, avg(freq) FILTER(experiment_group='control') AS c FROM panel)\nSELECT round(f,6) AS free_delivery,round(c,6) AS control,round(100*(f/c-1),4) AS lift_pct FROM a;",
    read: "Each row in the panel represents an assigned customer. Averaging frequency by group gives the expected number of orders per assigned user. The relative increase divides that difference by the paid group’s average.",
    limit:
      "The competition data covers four cities. Both groups could order overnight, so this test estimates the effect of the fee waiver. It cannot tell us what would happen if a store stopped delivering at night.",
    question: "How could a delivery promotion win on orders and lose on margin?",
  },
  "appointment-attendance": {
    revision: "3adbbdc800c04d8c5e4f92979b9b4020c1800eeb",
    date: "Nov 2026",
    role: "Model evaluation",
    problem:
      "How many appointments would be flagged for follow-up to identify most of the missed visits? A single accuracy score leaves this workload invisible.",
    method:
      "The project uses a chronological split and calibrated logistic regression. I selected a threshold of 0.210 on validation data and evaluated it on 16,579 later appointments from 3–8 June 2016.",
    contribution: {
      text: "I built the prediction pipeline and compared its results with a baseline. I separated model calibration, threshold selection and final testing so the last six days stayed out of tuning.",
      sha: "4d2ebd48ec4850d22fc8dce66fd4c9fcc0f3f965",
    },
    file: "src/evaluation/threshold.py#L36-L52",
    code: "total_cost = (cost_fp * fp) + (cost_fn * fn)",
    read: "During validation, a missed no-show counted four times as much as a false alert. This was an assumed penalty for comparing thresholds. The project did not measure the monetary cost of either outcome.",
    limit:
      "The evaluation uses historical appointment records from Vitória, Brazil. It has not been validated in India or tested in a live reminder program. These results do not measure the effect of reminders on attendance.",
    question: "What workload sits behind an 82% recall rate?",
  },
  "solar-forecasting": {
    revision: "96250cf00b6b86e7a429bcdf9c2a8c17d3f608b7",
    date: "Dec 2025",
    role: "Team project",
    problem:
      "A forecast can follow the day and night cycle closely while still missing the morning ramp. What does a simple baseline miss from one day to the next?",
    method:
      "The team’s application prepares weather and time inputs for a stack of XGBoost, LightGBM and random forest regressors. Linear regression combines the outputs. The saved configuration reports a 2023 training period and a 2024–25 test period.",
    limit:
      "The published configuration reports test MAE of 5.51 in model target units. The trained ensemble and paired power predictions are absent from this revision. The experiment here measures a separate solar radiation baseline. The team repository does not attribute the model implementation to individual contributors.",
    file: "model/model_config.json",
    code: '"meta_estimator": "LinearRegression"',
    read: "The linear layer combines the predictions of three different regression models. Compare the simpler baseline above on its own terms.",
    question: "How would you separate daily seasonality from forecasting skill?",
  },
  "fake-news-detection": {
    contribution: {
      text: "I updated the training and prediction code and revised the labels in the frontend. The comparison above follows the two pooling paths in the model.",
      sha: "158b19b43640dc8249db9d35d4e31b8008798cfa",
    },
    revision: "ab403bdced0a7664f1cd4ade4f24337272e6589d",
    date: "May 2026",
    role: "Classification project",
    problem:
      "A classifier can learn to recognize writing styles. How much of the decision depends on the way it combines words across a sequence?",
    method:
      "The training script compares two bidirectional LSTMs on the same seeded 80/20 split. One averages valid hidden states directly. The other learns query, key and value projections and mixes states with attention before pooling. Both report accuracy and area under the ROC curve.",
    limit:
      "The revision contains the training procedure without saved comparison scores. The numbers here are a transparent mathematical example with fixed inputs. Attention weights alone cannot establish why a trained model chose a label or whether a claim is true.",
    file: "src/bilstm_attention.py",
    code: "attn_weights = F.softmax(attn_weights, dim=-1)",
    read: "Each row becomes a set of weights adding up to one. The model masks padding before this operation and excludes padded positions from its final mean.",
    question: "How would you check whether the model learned publisher identity?",
  },
  "ocr-studio": {
    contribution: {
      text: "I connected the Flask application to a browser interface and added example JSON outputs so extraction could be checked against a known input.",
      sha: "cc39721cb592f882171ffb5cd62f123cfa386a94",
    },
    revision: "1f4ff22ee850d4a56b12de221a514b01a3ca0c28",
    date: "Mar 2026",
    role: "Document processing project",
    problem:
      "A scanned record can look readable and still lose an entire row during preprocessing. What survives the conversion to black and white?",
    method:
      "The Flask application loads a document with OpenCV, converts it to grayscale, applies a fixed cutoff and reads it with Tesseract. It writes the filename and extracted text to JSON. The experiment uses the same cutoff rule on two synthetic documents.",
    limit:
      "The captured runs use Tesseract.js 7.0.0 with English data. Fonts, scan quality and the original Python runtime can change the result. No visitor files are collected.",
    file: "app.py#L18-L33",
    code: "_, thresh = cv2.threshold(gray, 150, 255, cv2.THRESH_BINARY)",
    read: "At the project cutoff of 150, light strokes above the cutoff become white. Only the surviving ink reaches the OCR engine.",
    question: "How would you detect a missing row before exporting a result?",
  },
};
export const evidence: Record<
  string,
  { file: string; code: string; before: string; after: string; question: string }
> = {
  "rural-healthcare": {
    file: "scripts/computation/build_sql_pipeline.py",
    code: "ROUND(PERCENT_RANK() OVER (ORDER BY travel_time_minutes) * 100.0, 1) AS travel_time_score",
    before: "An overall gap score hides which inputs drove the ranking.",
    after:
      "Use SQL to rank the inputs on a shared scale. Split the result into staffing and infrastructure to compare district needs.",
    question: "What changes if travel time carries more weight?",
  },
  "samvidhan-ai": {
    file: "server/retrieval/hybrid_retriever.py#L115-L145",
    code: "base_score = 1.0 / (k + rank + 1)",
    before: "A different word for the same idea can cause keyword search to return nothing.",
    after:
      "Combine ranks from two methods, then inspect the original passage. The full project also boosts matches to an explicitly requested section.",
    question: "When does adding semantic search hurt an exact citation?",
  },
  medinote: {
    file: "backend/rag_engine.py#L238-L248",
    code: 'if resolved_region:\n    where_clause = {"region": resolved_region}',
    before: "A query without a region can draw on every indexed collection entry.",
    after:
      "Resolve the selected region and pass a metadata filter to retrieval. Leave the global option unfiltered and review the draft against the transcript.",
    question: "How would you test whether a draft changed what the speaker meant?",
  },
};
export const order = ["rural-healthcare", "samvidhan-ai", "medinote", ...Object.keys(details)];
