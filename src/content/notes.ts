export type Note = {
  slug: string;
  project: string;
  topic: string;
  title: string;
  intro: string;
  sections: { title: string; paragraphs: string[]; example?: string }[];
};

export const notes: Note[] = [
  {
    slug: "district-scores",
    project: "rural-healthcare",
    topic: "Data engineering",
    title: "What a single district score can hide",
    intro:
      "Dhenkanal scores 52.7 and Sitapur scores 54.3 in the mapper. The gap between their staffing scores is almost 58 points. The first comparison is easy to make and easy to misread.",
    sections: [
      {
        title: "Start with one row",
        paragraphs: [
          "The mapper combines five indicators. In the SQL pipeline, each one gets a percentile rank before it enters the index. Travel time in minutes and the share of vacant posts can then sit on the same scale.",
          "The weights are a modelling choice. The doctor gap and vacancy measures account for 45% of the total. The remaining 55% comes from facility coverage, travel time and facility quality.",
        ],
        example:
          "Overall score = 0.30 × doctor gap + 0.25 × facility density gap + 0.20 × travel time + 0.15 × vacancy + 0.10 × facility quality gap.",
      },
      {
        title: "Keep the components visible",
        paragraphs: [
          "Dhenkanal’s staffing gap is 87.5 and its infrastructure gap is 24.3. Sitapur has the opposite pattern, with scores of 29.6 and 74.4. Averaging those dimensions into a headline figure hides which one contributed most.",
          "That is why the comparison view keeps the two component scores next to the overall value. Switching map layers while holding the district pair fixed makes the difference visible.",
        ],
      },
      {
        title: "Check the arithmetic separately",
        paragraphs: [
          "The portfolio rebuilds all three scores for every district from the five exported components. Across 640 rows, the largest absolute difference from the stored values is 0.05 points, consistent with rounding to one decimal place.",
          "This check has a narrow purpose. It catches a changed formula or a misread column. The source includes generated estimates and approximate locations. Establishing whether those inputs reflect local conditions would take a separate comparison against dated records.",
        ],
      },
    ],
  },
  {
    slug: "hybrid-search",
    project: "samvidhan-ai",
    topic: "Information retrieval",
    title: "When a search query forgets the exact words",
    intro:
      "One reader types “Article 368”. Another asks about the limits of amending the Constitution. A useful search interface needs to handle both ways of asking and make the source easy to inspect.",
    sections: [
      {
        title: "Give the two searches different jobs",
        paragraphs: [
          "In Samvidhan AI, the keyword index rewards terms shared by a query and a passage. A distinctive identifier can carry a lot of information. The embedding index looks for similar meaning, which helps when the phrasing changes.",
          "Both indexes need a common passage identifier. Otherwise a single passage can take two places in the result list, and the interface has to guess whether two slightly different snippets refer to the same text.",
        ],
      },
      {
        title: "Use rank to combine results",
        paragraphs: [
          "A keyword score and a vector similarity can have very different ranges. Reciprocal rank fusion combines the positions in each result list. A passage earns a contribution for each list it appears in. A later reranking step reads the query and the candidate together.",
        ],
        example:
          "An illustrative example with k = 60 gives a passage ranked 2nd and 4th a score of 1/62 + 1/64 ≈ 0.0318. A passage ranked 1st in only one list gets 1/61 ≈ 0.0164.",
      },
      {
        title: "Let the reader check the source",
        paragraphs: [
          "My part of the project included search filters, a precedent graph and a comparison interface. In each view, preserving the connection between the excerpt and its source matters more than displaying a raw similarity score.",
          "Try the small keyword example with “Article 368”, then change it to “amending”. The example searches a handful of guest summaries. Its misses show why I’d test a full retrieval pipeline with exact queries, paraphrases and questions with no matching passage. I’d report the results for each group separately.",
        ],
      },
    ],
  },
  {
    slug: "reviewing-drafts",
    project: "medinote",
    topic: "Applied AI",
    title: "Designing a clinical draft for review",
    intro:
      "“I wrote it down on Tuesday” and “It started on Tuesday” look similar in a summary. Only one of them describes when the symptom began. A reviewer needs the original sentence close at hand.",
    sections: [
      {
        title: "Preserve the speaker and the wording",
        paragraphs: [
          "In a conversation, a question can mention a fact that the speaker never confirms. A draft can turn that question into a confident statement. Keeping the original speaker labels next to the draft makes these mistakes easier to spot.",
          "The portfolio example uses a synthetic exchange about a calendar entry. The first draft deliberately assigns the wrong meaning to a date. You can correct it without changing the original transcript.",
        ],
      },
      {
        title: "Separate the stages",
        paragraphs: [
          "MediNote separates transcription, guideline retrieval and drafting. That separation gives a reviewer three places to look for an error. Is the sentence in the transcript? Did a reference supply the wording? Did the draft introduce it?",
          "During the internship I worked on regional retrieval, SOAP generation and the frontend integration. Keeping the four note sections independently editable lets the reviewer repair one field while preserving the others.",
        ],
      },
      {
        title: "Measure what the reviewer has to correct",
        paragraphs: [
          "I’d start with synthetic examples that isolate a single mistake, such as the wrong speaker or a missing negation. For every example I’d keep the transcript, expected fact and edited text together.",
          "Counting omissions and unsupported additions separately would show which errors survive the review. A saved edit alone tells us little about the quality of the draft. This example demonstrates the interaction and provides no clinical validation.",
        ],
      },
    ],
  },
  {
    project: "solar-forecasting",
    slug: "forecast-baselines",
    topic: "Forecasting",
    title: "What yesterday’s sunlight can predict",
    intro:
      "A model can track the daily cycle and still miss the change that matters. An hourly baseline makes that difference visible.",
    sections: [
      {
        title: "Start with a forecast you can audit",
        paragraphs: [
          "I took the first 168 hourly records in the north region file. For each hour from 2 January onward, the simplest forecast looks back exactly 24 rows. A second forecast averages the same hour on every earlier day in this sample. Neither rule gets to see the day it is predicting.",
        ],
        example:
          "For 07:00 on 4 January the first rule uses 07:00 on 3 January. The second uses the three earlier readings at 07:00.",
      },
      {
        title: "Inspect the worst hour",
        paragraphs: [
          "Zero readings overnight can make the daily average error look reassuring. I keep the hourly pairs visible so a reader can jump to the largest miss. The input here is a surface radiation reading. Testing generated electrical power would require matching production observations and corresponding model outputs.",
          "To compare two production models I would fix a forecast horizon, reserve a later period, and report both full-day and daylight-only errors on the same set of hours.",
        ],
      },
    ],
  },
  {
    project: "fake-news-detection",
    slug: "attention-weights",
    topic: "Model evaluation",
    title: "What attention weights leave out",
    intro:
      "An attention diagram can show the path through a model. It takes a different test to show that the path helped.",
    sections: [
      {
        title: "Change one part of the model",
        paragraphs: [
          "TruthLens trains a bidirectional LSTM with and without attention. Both variants use the same split. A direct mean assigns equal weight to each valid hidden state. The attention variant mixes the states first, then averages the result.",
        ],
        example:
          "In the four-word illustration, setting every value equal would give each word 25% of the pooled weight. The interactive example isolates one value so the change is visible.",
      },
      {
        title: "Hold the evidence constant",
        paragraphs: [
          "I would record the seed, input IDs and preprocessing settings, then repeat the comparison across several training seeds. Matching sample IDs matters because a changed test set could move the result on its own.",
          "A second evaluation should hold out entire publishers and check near-duplicate stories. A strong random-split result could otherwise reflect a familiar style or repeated headline. The published revision contains the training procedure, so the portfolio leaves the winner open.",
        ],
      },
    ],
  },
  {
    project: "ocr-studio",
    slug: "missing-lines",
    topic: "Document processing",
    title: "Where the last line of a receipt went",
    intro:
      "Two synthetic receipts lost the same line. I checked the pixels before changing the recognition model.",
    sections: [
      {
        title: "Look at the input to recognition",
        paragraphs: [
          "OCR Studio converts a grayscale image to black and white at 150. I made three lines of text with ink values of 22, 128 and 171 against white. In the last line every pixel is lighter than the cutoff. The recognizer never sees its letters.",
        ],
        example:
          "The packing slip contains “Paper clips 40”. At a cutoff of 150 the extracted JSON ends with “Blue pens 12”. At 200 the third line reappears.",
      },
      {
        title: "Keep the failed runs",
        paragraphs: [
          "I saved six outputs from an offline English Tesseract run. On both samples the cutoffs of 100, 150 and 200 recovered one, two and three lines respectively. This is a controlled contrast test on generated documents.",
          "For new scans I would also test shadows, compression artifacts and faded backgrounds. Raising the cutoff can turn paper texture into ink. Keeping the input, cutoff and expected text together makes failures easier to reproduce.",
        ],
      },
    ],
  },
  {
    slug: "delivery-fee-test",
    project: "zippto-night-owl",
    topic: "Experiment design",
    title: "Why zero orders belong in the average",
    intro:
      "In the Zippto fee experiment, an early query counted only people who placed an order. That changed the question the analysis answered.",
    sections: [
      {
        title: "Start with the people assigned",
        paragraphs: [
          "A customer who places no orders never enters an order table. Starting with that table makes the experiment conditional on a purchase, even though the fee itself could influence who buys.",
          "I started with the 42,000 assignments instead. A left join brought in night orders. Customers without a matching row kept their place in the panel with a frequency of zero.",
        ],
        example:
          "Orders per assigned user were 0.7467 with free delivery and 0.6501 with the ₹25 fee. Dividing the difference by 0.6501 gives about 14.9% more orders.",
      },
      {
        title: "Check what the extra orders earned",
        paragraphs: [
          "Free delivery lowered night contribution margin by ₹12.48 per assigned user over eight weeks. The first week showed a clear increase in orders. By week eight the estimate was close to zero and its interval included both gains and losses.",
          "My recommendation for the case was to restore the fee and test which shifts to keep. Deciding whether to close a shift would require a separate comparison of service levels and avoidable costs.",
        ],
      },
    ],
  },
  {
    slug: "reading-recall",
    project: "appointment-attendance",
    topic: "Model evaluation",
    title: "How many alerts does 82% recall generate?",
    intro:
      "A model flagged 2,531 of the 3,087 missed appointments in a historical test set. To understand the workload, look at everyone it flagged.",
    sections: [
      {
        title: "Two denominators, one set of predictions",
        paragraphs: [
          "Recall starts with appointments that were missed. Precision starts with the appointments the model flagged. The numerator is the same in both calculations.",
          "In this test, the model also flagged 6,428 appointments that people attended. That brings the total to 8,959 flags. The meaning of the 82% figure changes once you see how many alerts were false positives.",
        ],
        example: "Recall = 2,531 ÷ 3,087 = 81.99%. Precision = 2,531 ÷ 8,959 = 28.25%.",
      },
      {
        title: "Keep the test period separate",
        paragraphs: [
          "I chose the threshold using the validation period and saved the final six days for evaluation. Repeatedly adjusting it to improve the test result would undermine the purpose of holding out those days.",
          "These appointments came from Vitória, Brazil, in 2016. I would need new evaluation data for a different setting and a separate experiment to find out if reminders improve attendance.",
        ],
      },
    ],
  },
];
