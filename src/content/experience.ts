/**
 * Career and education, newest first. `place` refers to an id in places.ts.
 * Use `where` instead of `place` for roles without a fixed city (contract, hybrid, freelance).
 */
export type Milestone = {
  kind: "work" | "education";
  title: string;
  org: string;
  period: string;
  place?: string;
  where?: string;
  points: string[];
  projects?: string[];
};

export const milestones: Milestone[] = [
  {
    kind: "work",
    title: "Data engineer",
    org: "Ericsson",
    period: "Dec 2026 – present",
    where: "Contract, hybrid",
    points: [
      "Batch and streaming data pipelines with Python, Spark, Kafka and Airflow.",
      "Data models and SQL transformations.",
      "Data quality checks, lineage and access controls.",
      "Feature, embedding and vector-store pipelines for GenAI and ML work.",
    ],
  },
  {
    kind: "work",
    title: "Full-stack and AI engineer",
    org: "Radiant Digital",
    period: "Feb 2025 – Oct 2026",
    place: "herndon",
    points: [
      "Built Java and Node backends, REST APIs and React and Angular front ends for Verizon, AT&T, Newfold Digital and the San Francisco courts.",
      "Built AADR, a multi-agent AI system that diagnoses the root cause of Verizon defects.",
      "Sole frontend lead on the San Francisco court access platform, over 125 screens.",
      "Cut page load time by about 40% on Angular and React apps.",
      "Owned the knowledge layer of an internal data insights platform.",
    ],
    projects: ["aadr", "sf-courts", "newfold-digital", "verizon-platforms", "data-insights-factory"],
  },
  {
    kind: "work",
    title: "AI intern",
    org: "Radiant Digital",
    period: "Mar 2024 – Feb 2025",
    place: "herndon",
    points: [
      "Built AI-driven features into full-stack applications, including an early defect classifier that grew into the AADR work.",
    ],
  },
  {
    kind: "education",
    title: "M.S. in Data Science",
    org: "Lewis University",
    period: "GPA 3.81",
    place: "romeoville",
    points: [
      "Capstone on Google Cloud with Vertex AI, BigQuery, TensorFlow, PyTorch and Kubernetes.",
      "Project work with Spark, Hadoop, R, Flask, Tableau and Power BI.",
    ],
  },
  {
    kind: "work",
    title: "Frontend developer (HTML integrator)",
    org: "vSplash Tech Labs",
    period: "Apr 2021 – Jul 2022",
    place: "hyderabad",
    points: [
      "Turned Figma designs into responsive, cross-browser interfaces with HTML, CSS and JavaScript.",
      "Integrated templates into content management systems without losing design fidelity.",
    ],
  },
  {
    kind: "work",
    title: "UI/UX intern",
    org: "vSplash Tech Labs",
    period: "Aug 2020 – Apr 2021",
    place: "hyderabad",
    points: ["Designed and built interface work for client sites while finishing my degree."],
  },
  {
    kind: "work",
    title: "Frontend developer",
    org: "Thoughtic Solutions",
    period: "Feb 2020 – Jul 2020",
    where: "Freelance",
    points: ["Freelance frontend development for client web projects."],
  },
  {
    kind: "education",
    title: "B.Tech in Computer Science",
    org: "Tirumala Engineering College",
    period: "2017 – 2021",
    place: "chilakaluripet",
    points: ["Where programming started: data structures, systems and my first web projects."],
  },
];
