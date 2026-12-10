import {
  Assessment,
  BusinessProject,
  ExerciseItem,
  Flashcard,
  InterviewQuestion
} from '../types/datalab';

function buildExerciseBank(): ExerciseItem[] {
  const bank: ExerciseItem[] = [];

  const sqlTemplates: Array<[string, string, string]> = [
    ['Select all customers', 'SELECT * FROM customers;', 'SELECT * FROM customers;'],
    [
      'Filter VIP customers',
      "SELECT customer_name, city FROM customers WHERE segment = 'VIP';",
      "SELECT customer_name, city FROM customers WHERE segment = 'VIP';"
    ],
    [
      'Top 3 most expensive products',
      'SELECT product_name, unit_price FROM products ORDER BY unit_price DESC LIMIT 3;',
      'SELECT product_name, unit_price FROM products ORDER BY unit_price DESC LIMIT 3;'
    ],
    [
      'Count total completed orders',
      "SELECT COUNT(*) AS completed_cnt FROM orders WHERE status = 'Completed';",
      "SELECT COUNT(*) AS completed_cnt FROM orders WHERE status = 'Completed';"
    ],
    [
      'Total revenue by store_id',
      "SELECT store_id, SUM(total_amount) AS revenue FROM orders WHERE status = 'Completed' GROUP BY store_id;",
      "SELECT store_id, SUM(total_amount) AS revenue FROM orders WHERE status = 'Completed' GROUP BY store_id;"
    ],
    [
      'Rank employees by salary',
      'SELECT emp_name, salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk FROM employees;',
      'SELECT emp_name, salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk FROM employees;'
    ]
  ];

  for (let i = 0; i < 60; i++) {
    const tpl = sqlTemplates[i % sqlTemplates.length];
    const diff: ExerciseItem['difficulty'] =
      i < 20 ? 'Beginner' : i < 45 ? 'Intermediate' : 'Advanced';
    bank.push({
      id: `ex-sql-${String(i + 1).padStart(2, '0')}`,
      lang: 'sql',
      title: `SQL #${i + 1}: ${tpl[0]}`,
      difficulty: diff,
      prompt: `Write a SQL query to: ${tpl[0].toLowerCase()} (Exercise ${i + 1} of 60).`,
      starter: i < 3 ? tpl[1] : '-- Write your SQL query here\n',
      solution: tpl[2],
      hint: `Use ${tpl[2].split(' ').slice(0, 4).join(' ')} ...`
    });
  }

  const pyTemplates: Array<[string, string, string]> = [
    [
      'Load orders CSV & count rows',
      "import pandas as pd\ndf = pd.read_csv('/data/orders.csv')\nprint(len(df))",
      "import pandas as pd\ndf = pd.read_csv('/data/orders.csv')\nprint(len(df))"
    ],
    [
      'Filter Electronics products',
      "import pandas as pd\np = pd.read_csv('/data/products.csv')\np[p['category']=='Electronics'][['product_name', 'unit_price']]",
      "import pandas as pd\np = pd.read_csv('/data/products.csv')\np[p['category']=='Electronics'][['product_name', 'unit_price']]"
    ],
    [
      'Mean salary by department',
      "import pandas as pd\ne = pd.read_csv('/data/employees.csv')\ne.groupby('dept_id', as_index=False)['salary'].mean()",
      "import pandas as pd\ne = pd.read_csv('/data/employees.csv')\ne.groupby('dept_id', as_index=False)['salary'].mean()"
    ],
    [
      'Fill missing customer cities',
      "import pandas as pd\nc = pd.read_csv('/data/customers.csv')\nc['city'] = c['city'].fillna('Unknown')\nc[['customer_name', 'city']]",
      "import pandas as pd\nc = pd.read_csv('/data/customers.csv')\nc['city'] = c['city'].fillna('Unknown')\nc[['customer_name', 'city']]"
    ],
    [
      'Calculate budget utilization %',
      "import pandas as pd\nb = pd.read_csv('/data/budgets.csv')\nx = pd.read_csv('/data/expenditures.csv')\nact = x.groupby('dept_name', as_index=False)['amount'].sum()\nres = b.merge(act, on='dept_name')\nres['pct'] = (res['amount']/res['allocated_amount']*100).round(1)\nres[['dept_name', 'pct']]",
      "import pandas as pd\nb = pd.read_csv('/data/budgets.csv')\nx = pd.read_csv('/data/expenditures.csv')\nact = x.groupby('dept_name', as_index=False)['amount'].sum()\nres = b.merge(act, on='dept_name')\nres['pct'] = (res['amount']/res['allocated_amount']*100).round(1)\nres[['dept_name', 'pct']]"
    ]
  ];

  for (let i = 0; i < 60; i++) {
    const tpl = pyTemplates[i % pyTemplates.length];
    const diff: ExerciseItem['difficulty'] =
      i < 20 ? 'Beginner' : i < 45 ? 'Intermediate' : 'Advanced';
    bank.push({
      id: `ex-py-${String(i + 1).padStart(2, '0')}`,
      lang: 'python',
      title: `Python #${i + 1}: ${tpl[0]}`,
      difficulty: diff,
      prompt: `Write Python/Pandas code to: ${tpl[0].toLowerCase()} (Exercise ${i + 1} of 60).`,
      starter: i < 2 ? tpl[1] : 'import pandas as pd\n# Write your Python solution here\n',
      solution: tpl[2],
      hint: 'Load the CSV from /data/ using pd.read_csv().'
    });
  }

  const rTemplates: Array<[string, string, string]> = [
    [
      'Read orders.csv and print row count',
      "o <- read.csv('/data/orders.csv')\ncat(nrow(o))\n",
      "o <- read.csv('/data/orders.csv')\ncat(nrow(o))\n"
    ],
    [
      'Summary of employee salaries',
      "e <- read.csv('/data/employees.csv')\nsummary(e$salary)",
      "e <- read.csv('/data/employees.csv')\nsummary(e$salary)"
    ],
    [
      'Aggregate spend by department',
      "x <- read.csv('/data/expenditures.csv')\naggregate(amount ~ dept_name, data=x, FUN=sum)",
      "x <- read.csv('/data/expenditures.csv')\naggregate(amount ~ dept_name, data=x, FUN=sum)"
    ],
    [
      'Correlation of rating & training',
      "r <- read.csv('/data/performance_reviews.csv')\nround(cor(r$rating, r$training_hours), 3)",
      "r <- read.csv('/data/performance_reviews.csv')\nround(cor(r$rating, r$training_hours), 3)"
    ],
    [
      'Linear regression rating ~ training',
      "r <- read.csv('/data/performance_reviews.csv')\ncoef(lm(rating ~ training_hours, data=r))",
      "r <- read.csv('/data/performance_reviews.csv')\ncoef(lm(rating ~ training_hours, data=r))"
    ]
  ];

  for (let i = 0; i < 60; i++) {
    const tpl = rTemplates[i % rTemplates.length];
    const diff: ExerciseItem['difficulty'] =
      i < 20 ? 'Beginner' : i < 45 ? 'Intermediate' : 'Advanced';
    bank.push({
      id: `ex-r-${String(i + 1).padStart(2, '0')}`,
      lang: 'r',
      title: `R #${i + 1}: ${tpl[0]}`,
      difficulty: diff,
      prompt: `Write R code to: ${tpl[0].toLowerCase()} (Exercise ${i + 1} of 60).`,
      starter: i < 2 ? tpl[1] : '# Write your R code here\n',
      solution: tpl[2],
      hint: 'Read CSVs from /data/ using read.csv().'
    });
  }

  return bank;
}

export const EXERCISE_BANK: ExerciseItem[] = buildExerciseBank();

export const ASSESSMENTS: Assessment[] = [
  {
    id: 'assess-daily',
    title: 'Daily Quick Check (SQL, Python & R)',
    type: 'Daily',
    durationMin: 10,
    questions: [
      {
        type: 'mcq',
        topic: 'SQL',
        q: 'Which SQL clause filters groups AFTER aggregation?',
        opts: ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'],
        ans: 1,
        exp: 'WHERE filters rows before GROUP BY; HAVING filters aggregated groups.'
      },
      {
        type: 'predict',
        topic: 'Python',
        q: 'What does `df["city"].fillna("Unknown")` return?',
        opts: [
          'Modifies df in place without assignment',
          'Returns a Series with NaNs replaced by "Unknown"',
          'Drops rows with NaN',
          'Raises KeyError'
        ],
        ans: 1,
        exp: 'fillna() returns a new Series unless assigned back or inplace=True.'
      },
      {
        type: 'mcq',
        topic: 'R',
        q: 'Which R function fits an Ordinary Least Squares linear regression model?',
        opts: ['glm()', 'lm()', 'cor()', 'aov()'],
        ans: 1,
        exp: 'lm(y ~ x, data = df) fits a linear regression model in Base R.'
      }
    ]
  },
  {
    id: 'assess-w1',
    title: 'Week 1 Technical Assessment',
    type: 'Weekly',
    durationMin: 20,
    questions: [
      {
        type: 'mcq',
        topic: 'SQL',
        q: 'What is the difference between RANK() and DENSE_RANK() on ties (100, 100, 90)?',
        opts: [
          'No difference',
          'RANK gives 1,1,3; DENSE_RANK gives 1,1,2',
          'RANK gives 1,2,3; DENSE_RANK gives 1,1,2',
          'DENSE_RANK skips numbers'
        ],
        ans: 1,
        exp: 'RANK leaves gaps after ties; DENSE_RANK never leaves gaps.'
      },
      {
        type: 'mcq',
        topic: 'SQL',
        q: 'In SQL Server vs PostgreSQL/SQLite, how do you limit output to 5 rows?',
        opts: [
          'SQL Server uses LIMIT 5',
          'SQL Server uses TOP 5',
          'Both use FETCH FIRST ONLY',
          'SQLite uses TOP 5'
        ],
        ans: 1,
        exp: 'T-SQL (SQL Server & Fabric) uses SELECT TOP 5; PostgreSQL/SQLite use LIMIT 5.'
      },
      {
        type: 'mcq',
        topic: 'Python',
        q: 'Which Pandas method combines two DataFrames on a shared key column?',
        opts: ['pd.concat()', 'df.merge()', 'df.pivot()', 'df.melt()'],
        ans: 1,
        exp: 'df.merge(other, on="key", how="left") performs SQL-style joins.'
      },
      {
        type: 'mcq',
        topic: 'R',
        q: 'In R, what does `prop.table(table(df$dept, df$status), margin = 1)` compute?',
        opts: [
          'Column percentages',
          'Row-wise proportions',
          'Overall grand total',
          'Chi-square p-value'
        ],
        ans: 1,
        exp: 'margin = 1 computes proportions across each row (e.g. attrition rate per department).'
      }
    ]
  },
  {
    id: 'assess-final',
    title: 'Final Mastery & Consultant Assessment',
    type: 'Final',
    durationMin: 45,
    questions: [
      {
        type: 'mcq',
        topic: 'SQL',
        q: 'Which join type returns all rows from both tables, filling NULLs where there is no match?',
        opts: ['INNER JOIN', 'LEFT JOIN', 'FULL OUTER JOIN', 'CROSS JOIN'],
        ans: 2,
        exp: 'FULL OUTER JOIN preserves unmatched rows from both left and right tables.'
      },
      {
        type: 'mcq',
        topic: 'Python',
        q: 'In Pandas, how do you calculate a running total of `amount`?',
        opts: [
          'df["amount"].cumsum()',
          'df["amount"].sum()',
          'df["amount"].rolling(1)',
          'df["amount"].pct_change()'
        ],
        ans: 0,
        exp: 'cumsum() computes cumulative sum down the Series.'
      },
      {
        type: 'mcq',
        topic: 'R',
        q: 'When is R generally preferred over Python in an analytics team?',
        opts: [
          'Building REST APIs',
          'Statistical hypothesis testing, regression diagnostics & ggplot2',
          'Spark streaming ETL',
          'Web scraping'
        ],
        ans: 1,
        exp: 'R excels at statistical modeling, inference, and publication-grade ggplot2 visualizations.'
      }
    ]
  }
];

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
  {
    id: 'iq-1',
    role: 'Senior Data Analyst',
    lang: 'SQL',
    q: 'How do you find the 2nd highest salary per department without using LIMIT/TOP?',
    answer:
      'Use a CTE with DENSE_RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS rnk, then filter WHERE rnk = 2. DENSE_RANK handles ties accurately.'
  },
  {
    id: 'iq-2',
    role: 'Power BI Developer',
    lang: 'SQL',
    q: 'When should business logic live in SQL Views/Fabric vs Power Query vs DAX?',
    answer:
      'Push joins, filtering, and heavy aggregations upstream to SQL/Fabric (query folding), use Power Query for light structural shaping, and reserve DAX for dynamic slicer-responsive measures (YoY, % of total).'
  },
  {
    id: 'iq-3',
    role: 'Data Analytics Consultant',
    lang: 'Python',
    q: 'How do you detect and handle duplicate rows in Pandas before loading a warehouse?',
    answer:
      'Use df.duplicated(subset=[...], keep=False) to audit duplicates, log them to a DQ table, and df.drop_duplicates(subset=[...], keep="last") after sorting by updated_at.'
  },
  {
    id: 'iq-4',
    role: 'BI Consultant',
    lang: 'R',
    q: 'How do you test whether salary differs significantly between employees who stayed vs left?',
    answer:
      'Run an independent two-sample t-test: t.test(salary ~ status, data = employees) or non-parametric wilcox.test() if skewed, and inspect the p-value (< 0.05) and confidence interval.'
  },
  {
    id: 'iq-5',
    role: 'Data Analyst',
    lang: 'SQL',
    q: 'What is the difference between UNION and UNION ALL, and which is faster?',
    answer:
      'UNION removes duplicate rows (requiring a sort/distinct step), whereas UNION ALL appends all rows as-is and is significantly faster.'
  }
];

export const BUSINESS_PROJECTS: BusinessProject[] = [
  {
    id: 'proj-1',
    title: 'Retail Sales Performance Analysis',
    tools: 'SQL + Python + Power BI',
    dataset: 'Retail & E-Commerce',
    problem:
      'Executive leadership needs a breakdown of category revenue, profit margin, store vs online channel mix, and YoY growth.',
    deliverables: [
      'SQL KPI summary query',
      'Python margin & YoY script',
      'Power BI executive card layout'
    ],
    solution: `SELECT p.category, SUM(oi.line_total) AS revenue, SUM(oi.line_total - p.unit_cost * oi.quantity) AS gross_profit\nFROM order_items oi JOIN products p ON oi.product_id = p.product_id\nJOIN orders o ON oi.order_id = o.order_id WHERE o.status = 'Completed'\nGROUP BY p.category ORDER BY revenue DESC;`
  },
  {
    id: 'proj-2',
    title: 'Employee Attrition Analysis',
    tools: 'SQL + R + Python',
    dataset: 'Human Resources',
    problem:
      'HR wants to identify which departments have the highest attrition and whether training hours or performance ratings correlate with leaving.',
    deliverables: [
      'Department attrition rate table',
      'R t-test on salary vs status',
      'Retention recommendations'
    ],
    solution: `SELECT d.dept_name, COUNT(*) AS total, SUM(CASE WHEN e.status='Left' THEN 1 ELSE 0 END) AS left_cnt\nFROM employees e JOIN departments d ON e.dept_id = d.dept_id GROUP BY d.dept_name;`
  },
  {
    id: 'proj-3',
    title: 'Financial Budget & Expenditure Analysis',
    tools: 'SQL + Python',
    dataset: 'Finance & Procurement',
    problem:
      'Track budget utilization % across departments and flag any department exceeding 85% utilization.',
    deliverables: [
      'Utilization % table',
      'Category spend breakdown',
      'Over-budget alert flag'
    ],
    solution: `SELECT b.dept_name, b.allocated_amount, SUM(x.amount) AS spent, ROUND(100.0*SUM(x.amount)/b.allocated_amount,1) AS util_pct\nFROM budgets b JOIN expenditures x ON b.dept_name = x.dept_name GROUP BY b.dept_name, b.allocated_amount;`
  },
  {
    id: 'proj-4',
    title: 'Customer Satisfaction & SLA Analysis',
    tools: 'SQL + R',
    dataset: 'Customer Service & SLA',
    problem:
      'Measure SLA compliance rate by channel and model how resolution_hours impacts SLA breach probability.',
    deliverables: [
      'Channel SLA compliance %',
      'R logistic regression summary',
      'CSAT null-audit'
    ],
    solution: `SELECT channel, COUNT(*) AS tickets, ROUND(100.0*AVG(sla_met),1) AS sla_pct, ROUND(AVG(csat_score),2) AS avg_csat FROM service_requests GROUP BY channel;`
  },
  {
    id: 'proj-5',
    title: 'Government KPI Performance Dashboard',
    tools: 'SQL + Power BI',
    dataset: 'Government KPI Reporting',
    problem:
      'Monitor quarterly target vs actual variance and Data Quality scores across government entities.',
    deliverables: [
      'KPI variance report',
      'DQ < 92 audit list',
      'Quarter-over-quarter trend'
    ],
    solution: `SELECT e.entity_name, k.kpi_name, k.period, k.actual_value - k.target_value AS variance, k.dq_score FROM kpi_performance k JOIN gov_entities e ON k.entity_id = e.entity_id;`
  },
  {
    id: 'proj-6',
    title: 'Data Quality Assessment Framework',
    tools: 'SQL + Python',
    dataset: 'All 5 Datasets',
    problem:
      'Build an automated completeness and validity check across customers, service_requests, and kpi_performance.',
    deliverables: ['Null count report', 'Duplicate check', 'DQ scorecard'],
    solution: `SELECT 'customers' AS tbl, COUNT(*) AS rows, SUM(CASE WHEN city IS NULL THEN 1 ELSE 0 END) AS null_city FROM customers;`
  },
  {
    id: 'proj-7',
    title: 'Sales Forecasting & Time-Series',
    tools: 'Python + R',
    dataset: 'Retail & E-Commerce',
    problem:
      'Analyze historical order trends and fit a baseline time-series / regression trend.',
    deliverables: [
      'Monthly revenue series',
      'R ts() decomposition/trend',
      'Forecast assumptions'
    ],
    solution: `SELECT SUBSTR(order_date, 1, 7) AS ym, SUM(total_amount) AS revenue FROM orders WHERE status='Completed' GROUP BY ym ORDER BY ym;`
  },
  {
    id: 'proj-8',
    title: 'Automated Monthly Business Reporting',
    tools: 'Python + SQL + Power BI',
    dataset: 'Retail & Finance',
    problem:
      'Create a repeatable script that pulls completed orders, computes KPIs, and outputs an executive summary.',
    deliverables: [
      'Automated Python ETL script',
      'Exception handling',
      'Executive summary table'
    ],
    solution: `SELECT status, COUNT(*) AS cnt, SUM(total_amount) AS total FROM orders GROUP BY status;`
  }
];

export const FLASHCARDS: Flashcard[] = [
  {
    id: 'fc-1',
    lang: 'SQL',
    front: 'Execution order of a SQL SELECT query',
    back: 'FROM -> JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY -> LIMIT'
  },
  {
    id: 'fc-2',
    lang: 'SQL',
    front: 'ROW_NUMBER() vs RANK() vs DENSE_RANK()',
    back: 'ROW_NUMBER: unique 1,2,3,4. RANK: ties get same rank with gaps (1,1,3). DENSE_RANK: ties get same rank, no gaps (1,1,2).'
  },
  {
    id: 'fc-3',
    lang: 'Python',
    front: 'Pandas .loc vs .iloc',
    back: '.loc selects by label/boolean condition (inclusive); .iloc selects by integer position (exclusive end).'
  },
  {
    id: 'fc-4',
    lang: 'Python',
    front: 'How to handle missing values in Pandas',
    back: 'df.isna().sum() to inspect; df.dropna() to remove; df.fillna(value) to impute.'
  },
  {
    id: 'fc-5',
    lang: 'R',
    front: 'R Left Join in Base R vs dplyr',
    back: 'Base R: merge(x, y, by="id", all.x=TRUE). dplyr: left_join(x, y, by="id").'
  },
  {
    id: 'fc-6',
    lang: 'R',
    front: 'Interpreting p-value in t.test() or lm()',
    back: 'If p-value < 0.05, reject the null hypothesis (statistically significant difference/relationship at 95% confidence).'
  }
];

export const CHEAT_SHEETS: Array<{ title: string; code: string }> = [
  {
    title: 'SQL Window Functions',
    code: 'ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC)\nSUM(amount) OVER (ORDER BY order_date) -- Running Total\nLAG(rev, 1) OVER (ORDER BY yr) -- Prior Period'
  },
  {
    title: 'SQL Dialect Quick Bridge',
    code: "Limit rows: TOP 5 (SQL Server/Fabric) vs LIMIT 5 (Postgres/SQLite)\nNull replace: ISNULL(a,0) (T-SQL) vs COALESCE(a,0) (ANSI)\nString agg: STRING_AGG(col, ',') (T-SQL/Postgres) vs GROUP_CONCAT (SQLite)"
  },
  {
    title: 'Python Pandas Essentials',
    code: 'df.groupby("cat", as_index=False)["sales"].sum()\ndf.merge(other, on="id", how="left")\npd.pivot_table(df, values="val", index="row", columns="col", aggfunc="sum")'
  },
  {
    title: 'R Analytics & Stats',
    code: 'aggregate(val ~ group, data = df, FUN = mean)\nmerge(x, y, by = "id", all.x = TRUE)\nt.test(salary ~ status, data = emp)\nlm(y ~ x1 + x2, data = df)'
  }
];

export const ROADMAP_WEEKS: Array<{
  weeks: string;
  title: string;
  sql: string;
  python: string;
  r: string;
}> = [
  {
    weeks: 'Weeks 1–2',
    title: 'Foundations & Core Querying',
    sql: 'Intro, SELECT, WHERE, Filtering, NULLs',
    python: 'Variables, Lists/Dicts, Loops, Functions',
    r: 'Syntax, Vectors, Data Frames, Summary'
  },
  {
    weeks: 'Weeks 3–4',
    title: 'Aggregations & Data Wrangling',
    sql: 'GROUP BY, HAVING, Joins, UNION',
    python: 'NumPy, Pandas DataFrames, Merging',
    r: 'Cleaning, Subsetting, Merging, Factors'
  },
  {
    weeks: 'Weeks 5–6',
    title: 'Intermediate Analytics & Transformation',
    sql: 'CASE WHEN, Date/String, Subqueries',
    python: 'GroupBy, Pivot Tables, Datetime',
    r: 'Aggregation, lubridate, Descriptive Stats'
  },
  {
    weeks: 'Weeks 7–8',
    title: 'Window Functions & Visualization',
    sql: 'CTEs, ROW_NUMBER, RANK, LEAD/LAG, Running Totals',
    python: 'Matplotlib/Seaborn, EDA, APIs',
    r: 'ggplot2, Probability, Correlation'
  },
  {
    weeks: 'Weeks 9–10',
    title: 'Statistical Modeling & Automation',
    sql: 'Views, Optimization, Data Quality, KPIs',
    python: 'DB Connectivity, ETL, Automated Reporting',
    r: 'Hypothesis Testing, Linear & Logistic Regression'
  },
  {
    weeks: 'Weeks 11–12',
    title: 'Projects, Time-Series & Interviews',
    sql: 'Analytical SQL & Mock Interviews',
    python: 'Intro to ML & Case Studies',
    r: 'Time-Series & Statistical Business Analysis'
  }
];
