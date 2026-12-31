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
    "id": "retail-sales-sql",
    "title": "Retail Sales and Profitability Analysis Using SQL",
    "context": "Independent SQL training case study · Jan–Sep 2026",
    "description": "Analyzed 10,000 retail sales lines across 5,000 orders using SQL joins, aggregation and data-validation checks. Built a dashboard showing ₦1.13 billion in recorded training revenue, ₦334.55 million gross profit, category performance and monthly sales trends.",
    "categories": [
      "sql"
    ],
    "tags": [
      "SQL",
      "MySQL-compatible analysis",
      "Data Validation",
      "Data Visualization"
    ],
    "visual": "dashboard",
    "image": "assets/images/apex_sql_sales_dashboard.png",
    "imageAlt": "Apex Retail sales and profitability dashboard: ₦1.134 billion in recorded training revenue, ₦334.5 million gross profit, 29.51% gross margin and 10,000 sales lines. Charts compare product categories and monthly revenue from January to September 2026.",
    "details": {
      "Project overview and business problem": "This independent case study examines retail revenue, cost of goods sold, gross profit and category performance using a fictional Apex Retail & Distribution practice dataset. The business questions are how much revenue was recorded, which categories contribute most, how sales vary by month, and whether the underlying calculations and table references are consistent.",
      "Dataset and reporting period": "16,400 records across six linked training tables, including 10,000 sales lines, 5,000 distinct order IDs and 599 customers appearing in the sales records. The reporting period is January–September 2026. Key sources include Sales_Fact, Product_Dim and Customer_Dim.",
      "Analysis objectives": [
        "Calculate revenue, cost of goods sold, gross profit, margin and order activity.",
        "Rank product categories and evaluate monthly revenue trends.",
        "Validate product and customer references and gross-profit arithmetic.",
        "Communicate the calculated results in a dashboard."
      ],
      "SQL methodology and data validation": [
        "Inspect table structures, keys, dates and financial fields.",
        "Use COUNT, COUNT(DISTINCT), SUM and ROUND to calculate financial KPIs and activity.",
        "JOIN Sales_Fact to Product_Dim and GROUP BY category; group sales by month for trend analysis.",
        "Use LEFT JOIN checks against Product_Dim and Customer_Dim and compare recorded gross profit with revenue minus cost of goods sold.",
        "Validation returned zero unmatched product references, zero unmatched customer references and zero gross-profit arithmetic mismatches across the 10,000 sales lines."
      ],
      "Verified key performance indicators": {
        "kind": "table",
        "columns": [
          "KPI",
          "Result"
        ],
        "rows": [
          [
            "Total training records",
            "16,400"
          ],
          [
            "Sales lines",
            "10,000"
          ],
          [
            "Unique orders",
            "5,000"
          ],
          [
            "Customers in sales records",
            "599"
          ],
          [
            "Total recorded revenue",
            "₦1,133,659,821.00"
          ],
          [
            "Cost of goods sold",
            "₦799,112,200.00"
          ],
          [
            "Gross profit",
            "₦334,547,621.00"
          ],
          [
            "Gross profit margin",
            "29.51%"
          ],
          [
            "Highest-revenue category",
            "Home Essentials"
          ],
          [
            "Home Essentials revenue",
            "₦292,577,928.85"
          ],
          [
            "Highest-revenue month",
            "September 2026"
          ],
          [
            "September revenue",
            "₦131,951,751.95"
          ]
        ]
      },
      "Key findings": [
        "Home Essentials led category revenue (₦292,577,928.85), followed by Electronics (₦290,438,842.15), Personal Care (₦276,564,541.15) and Office Supplies (₦274,078,508.85).",
        "September 2026 recorded the highest monthly revenue (₦131,951,751.95).",
        "Overall gross profit margin was 29.51%."
      ],
      "Project dashboard": {
        "kind": "dashboard",
        "caption": "Dashboard generated from calculated results in the fictional retail training dataset. Displayed dashboard values are rounded; the KPI table shows exact figures."
      },
      "Example SQL": {
        "kind": "code",
        "code": "SELECT COUNT(*) AS sales_lines,\n       COUNT(DISTINCT Order_ID) AS orders,\n       ROUND(SUM(Revenue_NGN), 2) AS revenue_ngn,\n       ROUND(SUM(Gross_Profit_NGN), 2) AS gross_profit_ngn,\n       ROUND(100 * SUM(Gross_Profit_NGN) /\n             NULLIF(SUM(Revenue_NGN), 0), 2) AS gross_margin_pct\nFROM Sales_Fact;"
      },
      "Skills and technologies": "SQL (MySQL-compatible queries), relational joins, COUNT, SUM, ROUND, GROUP BY, ORDER BY, monthly trend analysis, financial KPI calculation, data-quality validation and data visualization.",
      "Project outcome and limitations": "The deliverable is a reproducible financial summary and a dashboard image displaying revenue, gross profit, category rankings and monthly trends. The validation checks apply only to the specific fields tested and do not establish that the dataset is free from all possible quality issues. No client delivery, revenue increase, cost savings, production deployment or operational improvement is claimed.",
      "Source-data disclosure": "Independent SQL practice project. Apex Retail & Distribution and its transactions are fictional training material, not client or employer records. All reported figures were calculated from the supplied CSV practice dataset as documented in the case study."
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
