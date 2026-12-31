/*
  Edit this file to add or update projects.
  The "categories" array controls the filter buttons (all, excel, sql, power-bi, python).
  For NJFP dashboards, technologies are documented at the programme level in the CV.
  Replace placeholders with your own confirmed details; do not insert private datasets.
*/
const programmeTools = "Programme-level stack (not individual dashboard attribution): Python, SQL, Power BI, PostgreSQL/Supabase, REST APIs, Flask, Redis/RQ, APScheduler and Streamlit.";
const programmeCategories = ["sql", "power-bi", "python"];
const programmeTags = ["SQL", "Power BI", "Python", "Programme stack"];

const projects = [
  {
    id: "employability",
    title: "Employability Analytics Dashboard",
    context: "UNDP / NJFP · 2024–2025",
    description: "Analyzed participation, assessment results, training progress and employability outcomes.",
    categories: programmeCategories,
    tags: programmeTags,
    visual: "placeholder",
    details: {
      "Business problem": "Monitor fellow participation, assessment results, training progress and employability outcomes.",
      "Objective": "Support programme monitoring with reporting on employability indicators.",
      "Dataset": "Programme data; [Add approved dataset description].",
      "Approach": "Programme-wide data integration, KPI validation and automated reporting. [Add dashboard-specific methods].",
      "Tools": programmeTools,
      "Findings": "[Add confirmed dashboard findings].",
      "Recommendations": "[Add documented recommendations].",
      "Project link": "[Add approved project link or screenshot]."
    }
  },
  {
    id: "digital-skills",
    title: "Digital Skills & Literacy Dashboards",
    context: "UNDP / NJFP · 2024–2025",
    description: "Reported competencies, assessment performance, participation and demographic patterns.",
    categories: programmeCategories,
    tags: programmeTags,
    visual: "placeholder",
    details: {
      "Business problem": "Understand digital competencies and assessment participation across fellows.",
      "Objective": "Report digital skills, digital literacy, assessment performance and demographic patterns.",
      "Dataset": "Programme assessments and participant data; [Add approved dataset details].",
      "Approach": "Programme-wide data extraction, cleaning, validation and dashboard reporting. [Add assessment-specific steps].",
      "Tools": programmeTools,
      "Findings": "[Add confirmed assessment results].",
      "Recommendations": "[Add documented recommendations].",
      "Project link": "[Add approved project link or screenshot]."
    }
  },
  {
    id: "lms",
    title: "LMS Performance Dashboard",
    context: "UNDP / NJFP · 2024–2025",
    description: "Supported historical learning performance reporting across course enrollments, fellows and completions.",
    categories: programmeCategories,
    tags: programmeTags,
    visual: "metrics",
    details: {
      "Business problem": "Track learning management system performance and support programme reporting.",
      "Objective": "Report enrollments, unique fellows and course completions.",
      "Dataset": "Historical NJFP LMS programme snapshot. [Add approved snapshot date and dataset description].",
      "Approach": "At the programme level, supported automated extraction and processing every three hours, producing validated analytics-ready datasets.",
      "Tools": programmeTools,
      "Findings": "Historical snapshot: 11,695 course enrolments, 9,898 unique fellows and 4,101 course completions. These counts describe the programme snapshot, not a personal performance result.",
      "Recommendations": "[Add documented recommendations].",
      "Project link": "[Add approved project link or screenshot]."
    }
  },
  {
    id: "onboarding",
    title: "Fellow Onboarding Dashboard",
    context: "UNDP / NJFP · 2024–2025",
    description: "Tracked fellow onboarding, participation and demographic information for programme monitoring.",
    categories: programmeCategories,
    tags: programmeTags,
    visual: "placeholder",
    details: {
      "Business problem": "Track fellow onboarding and participation.",
      "Objective": "Provide programme reporting on onboarding, participation and demographics.",
      "Dataset": "Fellow onboarding and participant records; [Add approved dataset details].",
      "Approach": "Programme-level data integration, validation and recurring dashboard reporting. [Add onboarding-specific steps].",
      "Tools": programmeTools,
      "Findings": "[Add confirmed onboarding findings].",
      "Recommendations": "[Add documented recommendations].",
      "Project link": "[Add approved project link or screenshot]."
    }
  },
  {
    id: "udemy",
    title: "Data Analytics From Beginner To Advanced",
    context: "Published Udemy course · Training portfolio",
    description: "Created an applied analytics course covering Excel, SQL, Power BI, data modeling and business projects.",
    categories: ["excel", "sql", "power-bi"],
    tags: ["Excel", "SQL", "Power BI"],
    visual: "training",
    details: {
      "Business problem": "Develop practical analytics skills for business reporting.",
      "Objective": "Teach Excel, SQL, Power BI, data modeling and applied business projects.",
      "Dataset": "[Add approved course dataset or case study descriptions].",
      "Approach": "Built learning resources and exercises around applied business projects.",
      "Tools": "Excel, SQL and Power BI; data modeling.",
      "Findings": "The course is published on Udemy and is described in the CV as a Bestseller.",
      "Recommendations": "[Add documented learning recommendations].",
      "Project link": "[Add approved public course URL]."
    }
  },
  {
    id: "finance-training",
    title: "Data Analytics for Finance Programme",
    context: "Private UK learners · Training portfolio",
    description: "Designed and delivered a 12-week programme covering financial reporting, bank reconciliation, Power Query and dashboards.",
    categories: [],
    tags: ["Power Query", "Financial reporting"],
    visual: "training",
    details: {
      "Business problem": "Develop practical skills for finance-related analysis and reporting.",
      "Objective": "Build capability in financial reporting, bank reconciliation, Power Query and dashboard development.",
      "Dataset": "[Add approved example dataset descriptions].",
      "Approach": "Designed and delivered a 12-week training programme.",
      "Tools": "Power Query; additional specific tools [Confirm tools].",
      "Findings": "[Add documented participant or programme outcomes].",
      "Recommendations": "[Add documented recommendations].",
      "Project link": "[Add approved course materials or link]."
    }
  }
];
