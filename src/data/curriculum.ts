import { CrossLangProblem, LessonTopic } from '../types/datalab';

const SQL_CORE_TOPICS: LessonTopic[] = [
  {
    id: 'sql-01',
    title: 'Introduction to Databases',
    level: 'Beginner',
    mins: 20,
    objectives: [
      'Understand relational databases vs flat Excel/Power BI tables',
      'Identify rows, columns, primary keys, and foreign keys'
    ],
    concept:
      'A relational database organizes business data into normalized tables linked by keys, preventing duplication and ensuring data integrity—similar to a Star Schema data model in Power BI.',
    syntax: "SELECT name FROM sqlite_master WHERE type = 'table';",
    dialects:
      'ANSI SQL defines standard metadata via INFORMATION_SCHEMA.TABLES (SQL Server, PostgreSQL, MS Fabric). SQLite uses sqlite_master; Oracle uses USER_TABLES.',
    example: 'SELECT customer_id, customer_name, segment FROM customers;',
    exercise: 'List all products from the products table showing product_name and category.',
    starter: 'SELECT product_name, category\nFROM products;',
    solution: 'SELECT product_name, category FROM products;',
    hint: 'Use SELECT column1, column2 FROM table_name;',
    mistakes: [
      'Using SELECT * in production models instead of explicit columns',
      'Forgetting the semicolon at the end of a statement'
    ],
    interview: 'How does a relational database differ from a flat CSV or Excel sheet?',
    quiz: {
      q: 'Which key uniquely identifies each row in a table?',
      opts: ['Foreign Key', 'Primary Key', 'Composite Index', 'View Key'],
      ans: 1
    }
  },
  {
    id: 'sql-02',
    title: 'Relational Databases & Table Relationships',
    level: 'Beginner',
    mins: 25,
    objectives: [
      'Understand Primary Keys and Foreign Keys across business tables',
      'Trace 1-to-Many relationships between fact and dimension tables'
    ],
    concept:
      'Tables connect via Primary Keys (PK) and Foreign Keys (FK) in 1-to-Many or Many-to-Many relationships—the exact foundation of Power BI Model View.',
    syntax:
      'SELECT o.order_id, c.customer_name FROM orders o JOIN customers c ON o.customer_id = c.customer_id;',
    dialects:
      'All major dialects (SQL Server, PostgreSQL, Oracle, SQLite, Fabric SQL) support standard FOREIGN KEY constraints and JOINs.',
    example:
      'SELECT o.order_id, o.order_date, c.segment FROM orders o JOIN customers c ON o.customer_id = c.customer_id LIMIT 5;',
    exercise: 'Query order_id, order_date, and total_amount from orders.',
    starter: 'SELECT order_id, order_date, total_amount\nFROM orders;',
    solution: 'SELECT order_id, order_date, total_amount FROM orders;',
    hint: 'Select the three requested columns from orders.',
    mistakes: ['Confusing 1-to-Many direction when joining fact and dimension tables'],
    interview: 'What is referential integrity and why does it matter in BI?',
    quiz: {
      q: 'In orders(customer_id) -> customers(customer_id), orders.customer_id is a:',
      opts: ['Primary Key', 'Foreign Key', 'Surrogate Key', 'Candidate Key'],
      ans: 1
    }
  },
  {
    id: 'sql-03',
    title: 'SELECT, DISTINCT & Aliases',
    level: 'Beginner',
    mins: 20,
    objectives: [
      'Select explicit columns and apply readable column aliases',
      'Deduplicate query results with SELECT DISTINCT'
    ],
    concept:
      'SELECT chooses columns, DISTINCT removes duplicate combinations, and AS renames columns or tables for readable reporting.',
    syntax: 'SELECT DISTINCT column_name AS alias_name FROM table_name;',
    dialects:
      'ANSI SQL. Note: Oracle does not allow AS for table aliases (use FROM orders o, not FROM orders AS o).',
    example: 'SELECT DISTINCT category AS product_category FROM products;',
    exercise: 'Return all unique cities from the customers table aliased as customer_city.',
    starter: 'SELECT DISTINCT city AS customer_city\nFROM customers;',
    solution: 'SELECT DISTINCT city AS customer_city FROM customers;',
    hint: 'Place DISTINCT immediately after SELECT.',
    mistakes: ['Assuming DISTINCT applies to only one column when multiple columns are listed'],
    interview: 'What is the difference between SELECT DISTINCT and GROUP BY?',
    quiz: {
      q: 'Which keyword removes duplicate rows from a query result?',
      opts: ['UNIQUE', 'DISTINCT', 'DEDUP', 'SINGLE'],
      ans: 1
    }
  },
  {
    id: 'sql-04',
    title: 'WHERE & Filtering',
    level: 'Beginner',
    mins: 25,
    objectives: [
      'Filter rows early with WHERE conditions',
      'Combine numeric and text predicates cleanly'
    ],
    concept:
      'WHERE filters rows before any grouping or aggregation occurs—just like Table.SelectRows in Power Query.',
    syntax: "SELECT * FROM orders WHERE status = 'Completed' AND total_amount > 2000;",
    dialects:
      'String comparisons are case-sensitive in PostgreSQL, Oracle, and SQLite by default, but case-insensitive in SQL Server (depending on collation).',
    example: "SELECT order_id, total_amount FROM orders WHERE status = 'Completed';",
    exercise: "Find all orders with status = 'Completed' and total_amount >= 3000.",
    starter:
      "SELECT order_id, order_date, total_amount\nFROM orders\nWHERE status = 'Completed' AND total_amount >= 3000;",
    solution:
      "SELECT order_id, order_date, total_amount FROM orders WHERE status = 'Completed' AND total_amount >= 3000;",
    hint: 'Combine conditions with AND.',
    mistakes: [
      'Using = NULL instead of IS NULL',
      'Using double quotes for string literals in SQL Server/Oracle'
    ],
    interview: 'Why should you filter with WHERE before GROUP BY whenever possible?',
    quiz: {
      q: 'Which clause filters individual rows before aggregation?',
      opts: ['HAVING', 'WHERE', 'ORDER BY', 'QUALIFY'],
      ans: 1
    }
  }
];

const SQL_EXTRA: Array<[string, string, LessonTopic['level'], number, string]> = [
  ['sql-05', 'AND, OR, NOT, IN & BETWEEN', 'Beginner', 25, 'SELECT order_id, total_amount FROM orders WHERE total_amount BETWEEN 1000 AND 4000;'],
  ['sql-06', 'ORDER BY & LIMIT', 'Beginner', 20, 'SELECT product_name, unit_price FROM products ORDER BY unit_price DESC LIMIT 5;'],
  ['sql-07', 'NULL Handling (COALESCE & IS NULL)', 'Beginner', 25, "SELECT customer_name, COALESCE(city, 'Unknown') AS city FROM customers;"],
  ['sql-08', 'Aggregate Functions (SUM, COUNT, AVG, MIN, MAX)', 'Beginner', 30, "SELECT COUNT(*) AS total_orders, SUM(total_amount) AS revenue FROM orders WHERE status = 'Completed';"],
  ['sql-09', 'GROUP BY & HAVING', 'Intermediate', 30, 'SELECT status, COUNT(*) AS cnt, SUM(total_amount) AS total FROM orders GROUP BY status HAVING COUNT(*) > 1;'],
  ['sql-10', 'INNER, LEFT, RIGHT & FULL OUTER JOIN', 'Intermediate', 35, 'SELECT c.customer_name, COUNT(o.order_id) AS orders_cnt FROM customers c LEFT JOIN orders o ON c.customer_id = o.customer_id GROUP BY c.customer_name;'],
  ['sql-11', 'CROSS JOIN & Self Joins', 'Intermediate', 30, 'SELECT e.emp_name AS employee, m.emp_name AS manager FROM employees e LEFT JOIN employees m ON e.manager_id = m.emp_id;'],
  ['sql-12', 'UNION & UNION ALL', 'Intermediate', 20, "SELECT customer_name AS person_name, 'Customer' AS type FROM customers UNION ALL SELECT emp_name, 'Employee' FROM employees;"],
  ['sql-13', 'CASE WHEN Conditional Logic', 'Intermediate', 30, "SELECT order_id, total_amount, CASE WHEN total_amount >= 3000 THEN 'High' ELSE 'Standard' END AS tier FROM orders;"],
  ['sql-14', 'String, Numeric & Date Functions', 'Intermediate', 30, 'SELECT UPPER(customer_name) AS name_upper, SUBSTR(signup_date, 1, 4) AS signup_year FROM customers;'],
  ['sql-15', 'Subqueries & Correlated Subqueries', 'Intermediate', 35, 'SELECT emp_name, salary FROM employees WHERE salary > (SELECT AVG(salary) FROM employees);'],
  ['sql-16', 'Common Table Expressions (CTEs)', 'Intermediate', 35, "WITH completed AS (SELECT * FROM orders WHERE status = 'Completed') SELECT customer_id, SUM(total_amount) AS spend FROM completed GROUP BY customer_id;"],
  ['sql-17', 'Window Functions Overview', 'Advanced', 35, 'SELECT emp_name, dept_id, salary, AVG(salary) OVER (PARTITION BY dept_id) AS dept_avg FROM employees;'],
  ['sql-18', 'ROW_NUMBER, RANK & DENSE_RANK', 'Advanced', 35, 'SELECT emp_name, salary, ROW_NUMBER() OVER (ORDER BY salary DESC) AS rn, DENSE_RANK() OVER (ORDER BY salary DESC) AS drk FROM employees;'],
  ['sql-19', 'PARTITION BY Deep Dive', 'Advanced', 30, 'SELECT dept_id, emp_name, salary, RANK() OVER (PARTITION BY dept_id ORDER BY salary DESC) AS dept_rank FROM employees;'],
  ['sql-20', 'LEAD & LAG for Period-over-Period', 'Advanced', 35, 'SELECT order_id, order_date, total_amount, LAG(total_amount) OVER (ORDER BY order_date) AS prev_order FROM orders;'],
  ['sql-21', 'Running Totals & Moving Averages', 'Advanced', 35, "SELECT order_id, order_date, total_amount, SUM(total_amount) OVER (ORDER BY order_date) AS running_total FROM orders WHERE status = 'Completed';"],
  ['sql-22', 'CREATE, INSERT, UPDATE & DELETE', 'Intermediate', 30, "SELECT 'DML/DDL concepts demonstrated safely in Playground' AS note;"],
  ['sql-23', 'Views, Indexes & Stored Procedures', 'Intermediate', 30, "SELECT name, type FROM sqlite_master WHERE type IN ('table', 'view', 'index');"],
  ['sql-24', 'Query Optimization Fundamentals', 'Advanced', 35, 'EXPLAIN QUERY PLAN SELECT * FROM orders WHERE customer_id = 1;'],
  ['sql-25', 'Analytical SQL Patterns', 'Advanced', 35, 'WITH cat AS (SELECT p.category, SUM(oi.line_total) AS rev FROM order_items oi JOIN products p ON oi.product_id = p.product_id GROUP BY p.category) SELECT *, ROUND(100.0 * rev / SUM(rev) OVER (), 2) AS pct_share FROM cat;'],
  ['sql-26', 'Data Quality Validation in SQL', 'Advanced', 30, 'SELECT COUNT(*) AS total_rows, SUM(CASE WHEN city IS NULL THEN 1 ELSE 0 END) AS missing_city FROM customers;'],
  ['sql-27', 'KPI Calculations in SQL', 'Advanced', 35, 'SELECT e.entity_name, k.kpi_name, k.actual_value, k.target_value, ROUND(k.actual_value - k.target_value, 2) AS variance FROM kpi_performance k JOIN gov_entities e ON k.entity_id = e.entity_id;'],
  ['sql-28', 'SQL Technical Interview Questions', 'Advanced', 45, "SELECT dept_id, ROUND(100.0 * SUM(CASE WHEN status = 'Left' THEN 1 ELSE 0 END) / COUNT(*), 1) AS attrition_pct FROM employees GROUP BY dept_id;"]
];

export const SQL_TOPICS: LessonTopic[] = [
  ...SQL_CORE_TOPICS,
  ...SQL_EXTRA.map(([id, title, level, mins, query]) => ({
    id,
    title,
    level,
    mins,
    objectives: [
      `Master ${title} using ANSI SQL`,
      'Apply this pattern to real business datasets and technical interviews'
    ],
    concept: `${title} is a core analytical SQL capability used daily by Senior Data Analysts for reporting, data modeling, and KPI pipelines.`,
    syntax: query,
    dialects:
      'Written in ANSI SQL / SQLite 3.x. Equivalent T-SQL (SQL Server / MS Fabric), PostgreSQL, and Oracle notes apply for dialect-specific functions.',
    example: query,
    exercise: `Run and adapt the ${title} query against our live business database.`,
    starter: query,
    solution: query,
    hint: 'Click Run Code to execute against the live SQLite database, then modify columns or filters to explore.',
    mistakes: [
      'Forgetting to check NULL behavior',
      'Not validating grain/cardinality before aggregating'
    ],
    interview: `Explain a real-world BI scenario where ${title} solved a complex reporting requirement.`,
    quiz: {
      q: `Which statement best describes ${title}?`,
      opts: [
        'A core SQL analytical skill',
        'Only used in NoSQL databases',
        'Deprecated in ANSI SQL',
        'A Power BI visual setting'
      ],
      ans: 0
    }
  }))
];

const PYTHON_TOPIC_LIST: Array<[string, string, LessonTopic['level'], number, string]> = [
  ['py-01', 'Python Fundamentals & Variables', 'Beginner', 20, 'revenue = 4798.0\ntax_rate = 0.05\nprint(f"Net Revenue: {revenue * (1 - tax_rate):.2f} AED")'],
  ['py-02', 'Data Types & Operators', 'Beginner', 20, 'orders_count = 12\navg_order = 2450.5\nis_vip = True\nprint(type(orders_count), type(avg_order), orders_count * avg_order)'],
  ['py-03', 'Strings & String Manipulation', 'Beginner', 25, 'raw_city = "  dubai, uae  "\nclean_city = raw_city.strip().title()\nprint(clean_city)'],
  ['py-04', 'Conditional Statements (if / elif / else)', 'Beginner', 25, 'actual, target = 91.2, 92.0\nstatus = "On Track" if actual >= target else "Below Target"\nprint(status)'],
  ['py-05', 'Lists, Tuples, Dictionaries & Sets', 'Beginner', 30, 'kpis = {"Revenue": 148920, "Orders": 12, "CSAT": 4.2}\nfor k, v in kpis.items():\n    print(f"{k}: {v}")'],
  ['py-06', 'Loops (for & while)', 'Beginner', 25, 'sales = [4798, 2849, 1028, 1899]\ntotal = 0\nfor s in sales:\n    total += s\nprint("Total:", total)'],
  ['py-07', 'Functions & Modular Code', 'Beginner', 30, 'def calc_margin(revenue, cost):\n    return round((revenue - cost) / revenue * 100, 2)\nprint("Margin %:", calc_margin(3999, 2800))'],
  ['py-08', 'Lambda Functions & List Comprehensions', 'Intermediate', 25, 'amounts = [4798, 2849, 399, 5649]\nhigh_value = [a for a in amounts if a >= 2000]\nprint("High value orders:", high_value)'],
  ['py-09', 'Exception Handling (try / except)', 'Intermediate', 20, 'def safe_divide(a, b):\n    try:\n        return a / b\n    except ZeroDivisionError:\n        return 0\nprint(safe_divide(100, 0))'],
  ['py-10', 'File Handling (CSV, Excel & JSON)', 'Intermediate', 25, 'import pandas as pd\ndf = pd.read_csv("/data/orders.csv")\nprint(df.head())'],
  ['py-11', 'NumPy Arrays & Vectorized Math', 'Intermediate', 30, 'import numpy as np\nsalaries = np.array([34000, 24000, 22000, 38000, 18000])\nprint("Mean:", salaries.mean(), "Median:", np.median(salaries))'],
  ['py-12', 'Pandas DataFrames Fundamentals', 'Intermediate', 30, 'import pandas as pd\ndf = pd.read_csv("/data/products.csv")\ndf["margin"] = df["unit_price"] - df["unit_cost"]\ndf[["product_name", "category", "margin"]]'],
  ['py-13', 'Filtering & Sorting DataFrames', 'Intermediate', 30, 'import pandas as pd\ndf = pd.read_csv("/data/orders.csv")\ndf[df["status"] == "Completed"].sort_values("total_amount", ascending=False)'],
  ['py-14', 'Missing Value Handling', 'Intermediate', 30, 'import pandas as pd\ndf = pd.read_csv("/data/customers.csv")\ndf["city"] = df["city"].fillna("Unknown")\ndf'],
  ['py-15', 'Data Cleaning & Deduplication', 'Intermediate', 30, 'import pandas as pd\ndf = pd.read_csv("/data/customers.csv")\nprint("Nulls per column:\\n", df.isna().sum())'],
  ['py-16', 'Merging & Joining Datasets', 'Intermediate', 35, 'import pandas as pd\norders = pd.read_csv("/data/orders.csv")\ncust = pd.read_csv("/data/customers.csv")\nmerged = orders.merge(cust, on="customer_id", how="left")\nmerged[["order_id", "customer_name", "segment", "total_amount"]].head()'],
  ['py-17', 'GroupBy & Aggregation', 'Intermediate', 35, 'import pandas as pd\norders = pd.read_csv("/data/orders.csv")\norders[orders["status"]=="Completed"].groupby("store_id")["total_amount"].agg(["count", "sum", "mean"])'],
  ['py-18', 'Pivot Tables in Pandas', 'Intermediate', 30, 'import pandas as pd\norders = pd.read_csv("/data/orders.csv")\npd.pivot_table(orders, values="total_amount", index="store_id", columns="status", aggfunc="sum", fill_value=0)'],
  ['py-19', 'Date & Time Manipulation', 'Intermediate', 30, 'import pandas as pd\norders = pd.read_csv("/data/orders.csv")\norders["order_date"] = pd.to_datetime(orders["order_date"])\norders["year"] = orders["order_date"].dt.year\norders.groupby("year")["total_amount"].sum()'],
  ['py-20', 'Data Visualization (Matplotlib & Seaborn)', 'Intermediate', 35, 'import pandas as pd\norders = pd.read_csv("/data/orders.csv")\nprint("Summary ready for plotting:\\n", orders.groupby("status")["total_amount"].sum())'],
  ['py-21', 'Exploratory Data Analysis (EDA)', 'Advanced', 35, 'import pandas as pd\ndf = pd.read_csv("/data/employees.csv")\ndf.describe()'],
  ['py-22', 'API Integration & JSON Parsing', 'Advanced', 30, 'import json\npayload = \'{"entity": "Smart Mobility", "actual": 94.1, "target": 93.0}\'\ndata = json.loads(payload)\nprint(data["entity"], "Variance:", round(data["actual"] - data["target"], 2))'],
  ['py-23', 'Database Connectivity (SQL + Python)', 'Advanced', 30, 'import sqlite3, pandas as pd\nconn = sqlite3.connect(":memory:")\npd.read_csv("/data/orders.csv").to_sql("orders", conn, index=False)\npd.read_sql("SELECT status, COUNT(*) as cnt FROM orders GROUP BY status", conn)'],
  ['py-24', 'Automated Reporting & ETL Pipelines', 'Advanced', 35, 'import pandas as pd\norders = pd.read_csv("/data/orders.csv")\nreport = orders[orders["status"]=="Completed"].groupby("customer_id")["total_amount"].sum().reset_index()\nreport'],
  ['py-25', 'Statistical Analysis & Intro to ML', 'Advanced', 40, 'import numpy as np, pandas as pd\ndf = pd.read_csv("/data/performance_reviews.csv")\nprint("Correlation rating vs training_hours:", round(df["rating"].corr(df["training_hours"]), 3))'],
  ['py-26', 'Python Technical Interview Questions', 'Advanced', 45, 'import pandas as pd\ndf = pd.read_csv("/data/employees.csv")\natt = df.groupby("dept_id").apply(lambda g: round((g["status"]=="Left").mean()*100, 1))\nprint("Attrition % by dept:\\n", att)']
];

export const PYTHON_TOPICS: LessonTopic[] = PYTHON_TOPIC_LIST.map(([id, title, level, mins, code]) => ({
  id,
  title,
  level,
  mins,
  objectives: [
    `Understand ${title} for Data Analytics`,
    'Translate Power Query / DAX thinking into Python & Pandas'
  ],
  concept: `${title} empowers data analysts to automate data preparation, validate quality, and build reproducible analytics pipelines beyond Excel/Power BI limits.`,
  syntax: code,
  dialects:
    'Runs on CPython 3.12 (Pyodide WebAssembly) with NumPy & Pandas preloaded and all 5 business datasets mounted at /data/*.csv.',
  example: code,
  exercise: `Execute and extend the ${title} snippet using the /data/ CSV datasets.`,
  starter: code,
  solution: code,
  hint: 'Click Run Code to execute in real Python 3.12 + Pandas.',
  mistakes: [
    'Mutating a DataFrame slice without .copy()',
    'Forgetting pd.to_datetime() before .dt accessors'
  ],
  interview: `How would you use ${title} in an automated monthly reporting pipeline?`,
  quiz: {
    q: 'In Pandas, which method reads a CSV file into a DataFrame?',
    opts: ['pd.load_csv()', 'pd.read_csv()', 'pd.open_csv()', 'pd.import_csv()'],
    ans: 1
  }
}));

const R_TOPIC_LIST: Array<[string, string, LessonTopic['level'], number, string]> = [
  ['r-01', 'Introduction to R & Syntax', 'Beginner', 20, 'revenue <- 4798\ncost <- 2800\nmargin <- round((revenue - cost) / revenue * 100, 2)\ncat("Margin %:", margin, "\\n")'],
  ['r-02', 'Data Types & Vectors', 'Beginner', 25, 'sales <- c(4798, 2849, 1028, 1899, 5649)\ncat("Mean:", mean(sales), "Total:", sum(sales), "\\n")'],
  ['r-03', 'Matrices, Lists & Factors', 'Beginner', 25, 'segments <- factor(c("VIP", "Corporate", "Consumer", "VIP"))\ntable(segments)'],
  ['r-04', 'Data Frames Fundamentals', 'Beginner', 25, 'orders <- read.csv("/data/orders.csv")\nhead(orders, 5)'],
  ['r-05', 'Conditional Statements, Loops & Functions', 'Beginner', 30, 'calc_variance <- function(actual, target) { round(actual - target, 2) }\ncalc_variance(94.1, 93.0)'],
  ['r-06', 'Reading CSV & Excel Files', 'Beginner', 20, 'products <- read.csv("/data/products.csv")\nstr(products)'],
  ['r-07', 'Data Cleaning & Missing Values', 'Intermediate', 30, 'cust <- read.csv("/data/customers.csv", na.strings=c("", "NA"))\nsum(is.na(cust$city))'],
  ['r-08', 'Tidyverse, dplyr & tidyr Concepts', 'Intermediate', 35, 'orders <- read.csv("/data/orders.csv")\ncompleted <- subset(orders, status == "Completed")\naggregate(total_amount ~ store_id, data = completed, FUN = sum)'],
  ['r-09', 'Filtering, Selecting & Mutating', 'Intermediate', 30, 'products <- read.csv("/data/products.csv")\nproducts$margin <- products$unit_price - products$unit_cost\nproducts[, c("product_name", "category", "margin")]'],
  ['r-10', 'Grouping & Summarizing', 'Intermediate', 30, 'emp <- read.csv("/data/employees.csv")\naggregate(salary ~ dept_id, data = emp, FUN = mean)'],
  ['r-11', 'Joining Datasets in R', 'Intermediate', 30, 'orders <- read.csv("/data/orders.csv")\ncust <- read.csv("/data/customers.csv")\nm <- merge(orders, cust, by = "customer_id", all.x = TRUE)\nhead(m[, c("order_id", "customer_name", "total_amount")], 5)'],
  ['r-12', 'Date Manipulation (lubridate & Base R)', 'Intermediate', 25, 'orders <- read.csv("/data/orders.csv")\norders$year <- substr(orders$order_date, 1, 4)\naggregate(total_amount ~ year, data = orders, FUN = sum)'],
  ['r-13', 'Data Visualization with ggplot2', 'Intermediate', 35, 'orders <- read.csv("/data/orders.csv")\ntapply(orders$total_amount, orders$status, sum)'],
  ['r-14', 'Descriptive Statistics', 'Intermediate', 30, 'emp <- read.csv("/data/employees.csv")\nsummary(emp$salary)'],
  ['r-15', 'Probability Fundamentals', 'Intermediate', 30, 'tickets <- read.csv("/data/service_requests.csv")\nmean(tickets$sla_met)'],
  ['r-16', 'Correlation Analysis', 'Intermediate', 30, 'rev <- read.csv("/data/performance_reviews.csv")\ncor(rev$rating, rev$training_hours)'],
  ['r-17', 'Hypothesis Testing (t-test & Chi-Square)', 'Advanced', 35, 'emp <- read.csv("/data/employees.csv")\nt.test(salary ~ status, data = emp)'],
  ['r-18', 'Linear Regression Modeling', 'Advanced', 35, 'rev <- read.csv("/data/performance_reviews.csv")\nmodel <- lm(rating ~ training_hours, data = rev)\nsummary(model)'],
  ['r-19', 'Logistic Regression Fundamentals', 'Advanced', 35, 'tickets <- read.csv("/data/service_requests.csv")\nfit <- glm(sla_met ~ resolution_hours, data = tickets, family = binomial())\nsummary(fit)$coefficients'],
  ['r-20', 'Time-Series Analysis Fundamentals', 'Advanced', 35, 'ts_sales <- ts(c(120, 135, 142, 160, 155, 178), frequency = 4)\nprint(ts_sales)'],
  ['r-21', 'Exploratory Data Analysis in R', 'Advanced', 35, 'kpi <- read.csv("/data/kpi_performance.csv")\nsummary(kpi[, c("target_value", "actual_value", "dq_score")])'],
  ['r-22', 'Statistical Business Analysis', 'Advanced', 35, 'kpi <- read.csv("/data/kpi_performance.csv")\nkpi$variance <- kpi$actual_value - kpi$target_value\nkpi[, c("kpi_name", "period", "variance")]'],
  ['r-23', 'R vs Python: When to Choose Which', 'Intermediate', 25, 'cat("Use R for statistical inference, hypothesis testing, & ggplot2.\\nUse Python for ETL, APIs, & ML production pipelines.\\n")'],
  ['r-24', 'R Interview Questions & Case Studies', 'Advanced', 40, 'emp <- read.csv("/data/employees.csv")\nprop.table(table(emp$dept_id, emp$status), margin = 1)']
];

export const R_TOPICS: LessonTopic[] = R_TOPIC_LIST.map(([id, title, level, mins, code]) => ({
  id,
  title,
  level,
  mins,
  objectives: [
    `Master ${title} in R`,
    'Interpret statistical outputs for executive BI stakeholders'
  ],
  concept: `${title} leverages R's statistical computing heritage—ideal for hypothesis testing, regression, and rapid exploratory analysis.`,
  syntax: code,
  dialects:
    'Runs on genuine R 4.x (WebR WebAssembly) with Base R & stats preloaded and datasets at /data/*.csv.',
  example: code,
  exercise: `Run and inspect the ${title} analysis in R.`,
  starter: code,
  solution: code,
  hint: 'Click Run Code to execute in WebR.',
  mistakes: [
    'Using = instead of <- by habit (works in args, less idiomatic for assignment)',
    'Forgetting na.rm = TRUE in mean()/sum()'
  ],
  interview: `When would you choose R over Python for ${title}?`,
  quiz: {
    q: 'Which operator is the standard assignment operator in R?',
    opts: ['==', '<-', ':=', '=>'],
    ans: 1
  }
}));

export const CROSS_LANG_PROBLEMS: CrossLangProblem[] = [
  {
    id: 'cl-01',
    title: '1. Calculating Total Sales by Category',
    businessContext:
      'Finance & Category Managers need total completed revenue grouped by product category, sorted highest to lowest.',
    sql: `SELECT p.category, ROUND(SUM(oi.line_total), 2) AS total_sales\nFROM order_items oi\nJOIN products p ON oi.product_id = p.product_id\nJOIN orders o ON oi.order_id = o.order_id\nWHERE o.status = 'Completed'\nGROUP BY p.category\nORDER BY total_sales DESC;`,
    python: `import pandas as pd\noi = pd.read_csv('/data/order_items.csv')\np = pd.read_csv('/data/products.csv')\no = pd.read_csv('/data/orders.csv')\ndf = oi.merge(p, on='product_id').merge(o, on='order_id')\ndf[df['status']=='Completed'].groupby('category', as_index=False)['line_total'].sum().sort_values('line_total', ascending=False)`,
    r: `oi <- read.csv('/data/order_items.csv')\np <- read.csv('/data/products.csv')\no <- read.csv('/data/orders.csv')\ndf <- merge(merge(oi, p, by='product_id'), o, by='order_id')\ndf <- subset(df, status == 'Completed')\nres <- aggregate(line_total ~ category, data=df, FUN=sum)\nres[order(-res$line_total), ]`,
    dax: `Total Sales = CALCULATE(SUM(order_items[line_total]), orders[status] = "Completed")\n-- Placed in a Matrix/Bar Chart with products[category] on Axis.`,
    powerQuery: `Table.Group(FilteredOrders, {"category"}, {{"TotalSales", each List.Sum([line_total]), type number}})`,
    comparison:
      'SQL pushes aggregation directly to the warehouse engine; Pandas excels when chained with downstream ML/Excel export; R provides compact formula aggregation; DAX evaluates dynamically under filter context.'
  },
  {
    id: 'cl-02',
    title: '2. Identifying Duplicate Records',
    businessContext:
      'Data Quality audit: detect customers who have placed multiple orders on the same store or duplicate attribute combinations.',
    sql: `SELECT customer_id, store_id, COUNT(*) AS order_count\nFROM orders\nGROUP BY customer_id, store_id\nHAVING COUNT(*) > 1;`,
    python: `import pandas as pd\no = pd.read_csv('/data/orders.csv')\no[o.duplicated(subset=['customer_id', 'store_id'], keep=False)][['order_id', 'customer_id', 'store_id']]`,
    r: `o <- read.csv('/data/orders.csv')\ndup_mask <- duplicated(o[, c('customer_id', 'store_id')]) | duplicated(o[, c('customer_id', 'store_id')], fromLast=TRUE)\no[dup_mask, c('order_id', 'customer_id', 'store_id')]`,
    dax: `Order Count = COUNTROWS(orders)\n-- Filter visual where [Order Count] > 1`,
    powerQuery: `Table.Group(orders, {"customer_id", "store_id"}, {{"Count", each Table.RowCount(_), Int64.Type}}) -> Filter Count > 1`,
    comparison:
      'SQL GROUP BY + HAVING is ideal for large tables; Pandas .duplicated(keep=False) flags all duplicate rows immediately for inspection.'
  },
  {
    id: 'cl-03',
    title: '3. Calculating Year-over-Year (YoY) Growth',
    businessContext:
      'Executive dashboard KPI: compare 2025 completed revenue against 2024 revenue.',
    sql: `WITH yearly AS (\n  SELECT SUBSTR(order_date, 1, 4) AS yr, SUM(total_amount) AS rev\n  FROM orders WHERE status = 'Completed'\n  GROUP BY SUBSTR(order_date, 1, 4)\n)\nSELECT yr, rev, LAG(rev) OVER (ORDER BY yr) AS prev_yr,\n  ROUND((rev - LAG(rev) OVER (ORDER BY yr)) * 100.0 / LAG(rev) OVER (ORDER BY yr), 2) AS yoy_pct\nFROM yearly;`,
    python: `import pandas as pd\no = pd.read_csv('/data/orders.csv')\no = o[o['status']=='Completed'].copy()\no['yr'] = pd.to_datetime(o['order_date']).dt.year\ny = o.groupby('yr', as_index=False)['total_amount'].sum()\ny['yoy_pct'] = (y['total_amount'].pct_change() * 100).round(2)\ny`,
    r: `o <- subset(read.csv('/data/orders.csv'), status == 'Completed')\no$yr <- substr(o$order_date, 1, 4)\ny <- aggregate(total_amount ~ yr, data=o, FUN=sum)\ny$prev <- c(NA, head(y$total_amount, -1))\ny$yoy_pct <- round((y$total_amount - y$prev) / y$prev * 100, 2)\ny`,
    dax: `YoY % = VAR Prev = CALCULATE([Total Sales], SAMEPERIODLASTYEAR('Date'[Date])) RETURN DIVIDE([Total Sales] - Prev, Prev)`,
    powerQuery: 'Usually computed in DAX rather than Power Query so it responds to date slicers.',
    comparison:
      'DAX SAMEPERIODLASTYEAR handles arbitrary calendar slicers; SQL LAG() and Pandas .pct_change() are clean for fixed-grain reporting tables.'
  },
  {
    id: 'cl-04',
    title: '4. Top 5 Performing Departments by Avg Salary',
    businessContext: 'HR & Leadership review: rank departments by average employee salary.',
    sql: `SELECT d.dept_name, ROUND(AVG(e.salary), 0) AS avg_salary\nFROM employees e\nJOIN departments d ON e.dept_id = d.dept_id\nGROUP BY d.dept_name\nORDER BY avg_salary DESC\nLIMIT 5;`,
    python: `import pandas as pd\ne = pd.read_csv('/data/employees.csv')\nd = pd.read_csv('/data/departments.csv')\ne.merge(d, on='dept_id').groupby('dept_name', as_index=False)['salary'].mean().sort_values('salary', ascending=False).head(5)`,
    r: `e <- read.csv('/data/employees.csv')\nd <- read.csv('/data/departments.csv')\nm <- merge(e, d, by='dept_id')\nres <- aggregate(salary ~ dept_name, data=m, FUN=mean)\nhead(res[order(-res$salary), ], 5)`,
    dax: `Top 5 Depts = TOPN(5, SUMMARIZE(departments, departments[dept_name], "AvgSal", AVERAGE(employees[salary])), [AvgSal], DESC)`,
    powerQuery: `Table.FirstN(Table.Sort(GroupedDepts, {{"AvgSalary", Order.Descending}}), 5)`,
    comparison:
      'All four tools support Top-N ranking; SQL LIMIT / TOP and Pandas .nlargest() / .head() are fastest to read.'
  },
  {
    id: 'cl-05',
    title: '5. Handling Missing Values',
    businessContext:
      'Clean null city values in customers and null CSAT scores in service_requests before reporting.',
    sql: `SELECT customer_id, customer_name, COALESCE(city, 'Not Provided') AS city_clean\nFROM customers;`,
    python: `import pandas as pd\nc = pd.read_csv('/data/customers.csv')\nc['city_clean'] = c['city'].fillna('Not Provided')\nc[['customer_id', 'customer_name', 'city_clean']]`,
    r: `c <- read.csv('/data/customers.csv', na.strings=c('', 'NA'))\nc$city_clean <- ifelse(is.na(c$city), 'Not Provided', c$city)\nc[, c('customer_id', 'customer_name', 'city_clean')]`,
    dax: `City Clean = COALESCE(customers[city], "Not Provided")`,
    powerQuery: `Table.ReplaceValue(customers, null, "Not Provided", Replacer.ReplaceValue, {"city"})`,
    comparison:
      'COALESCE in SQL and DAX share the exact same name and semantics; Power Query ReplaceValue handles it during ingestion.'
  },
  {
    id: 'cl-06',
    title: '6. Joining Customer & Transaction Tables',
    businessContext:
      'Combine customers with orders using a LEFT JOIN so customers with zero orders are still visible.',
    sql: `SELECT c.customer_name, c.segment, COUNT(o.order_id) AS orders_cnt, COALESCE(SUM(o.total_amount), 0) AS lifetime_spend\nFROM customers c\nLEFT JOIN orders o ON c.customer_id = o.customer_id\nGROUP BY c.customer_id, c.customer_name, c.segment;`,
    python: `import pandas as pd\nc = pd.read_csv('/data/customers.csv')\no = pd.read_csv('/data/orders.csv')\nm = c.merge(o, on='customer_id', how='left')\nm.groupby(['customer_id', 'customer_name', 'segment'], as_index=False).agg(orders_cnt=('order_id', 'count'), lifetime_spend=('total_amount', 'sum'))`,
    r: `c <- read.csv('/data/customers.csv')\no <- read.csv('/data/orders.csv')\nm <- merge(c, o, by='customer_id', all.x=TRUE)\naggregate(total_amount ~ customer_name + segment, data=m, FUN=function(x) sum(x, na.rm=TRUE))`,
    dax: `-- Relationship in Model View: customers[customer_id] 1 -> * orders[customer_id]\nLifetime Spend = COALESCE(SUM(orders[total_amount]), 0)`,
    powerQuery: `Table.NestedJoin(customers, {"customer_id"}, orders, {"customer_id"}, "Orders", JoinKind.LeftOuter)`,
    comparison:
      'Notice how Power BI relationships eliminate manual join syntax in DAX, whereas SQL/Python/R require explicit LEFT JOIN / how="left" / all.x=TRUE.'
  },
  {
    id: 'cl-07',
    title: '7. Calculating Running Totals',
    businessContext: 'Track cumulative completed sales over time.',
    sql: `SELECT order_id, order_date, total_amount,\n  SUM(total_amount) OVER (ORDER BY order_date, order_id) AS running_total\nFROM orders WHERE status = 'Completed';`,
    python: `import pandas as pd\no = pd.read_csv('/data/orders.csv')\no = o[o['status']=='Completed'].sort_values(['order_date', 'order_id']).copy()\no['running_total'] = o['total_amount'].cumsum()\no[['order_id', 'order_date', 'total_amount', 'running_total']]`,
    r: `o <- subset(read.csv('/data/orders.csv'), status == 'Completed')\no <- o[order(o$order_date, o$order_id), ]\no$running_total <- cumsum(o$total_amount)\no[, c('order_id', 'order_date', 'total_amount', 'running_total')]`,
    dax: `Running Total = CALCULATE(SUM(orders[total_amount]), FILTER(ALLSELECTED(orders[order_date]), orders[order_date] <= MAX(orders[order_date])))`,
    powerQuery: `List.Sum(List.FirstN(SalesList, [Index]))`,
    comparison:
      'SQL Window SUM() OVER and Python/R cumsum() are far simpler and faster than DAX FILTER(ALLSELECTED(...)) patterns.'
  },
  {
    id: 'cl-08',
    title: '8. Calculating Employee Attrition Rates',
    businessContext: 'HR KPI: percentage of employees with status = "Left" per department.',
    sql: `SELECT d.dept_name,\n  COUNT(*) AS headcount,\n  SUM(CASE WHEN e.status = 'Left' THEN 1 ELSE 0 END) AS leavers,\n  ROUND(100.0 * SUM(CASE WHEN e.status = 'Left' THEN 1 ELSE 0 END) / COUNT(*), 1) AS attrition_pct\nFROM employees e JOIN departments d ON e.dept_id = d.dept_id\nGROUP BY d.dept_name;`,
    python: `import pandas as pd\ne = pd.read_csv('/data/employees.csv')\nd = pd.read_csv('/data/departments.csv')\nm = e.merge(d, on='dept_id')\nm['is_left'] = (m['status'] == 'Left').astype(int)\nres = m.groupby('dept_name', as_index=False).agg(headcount=('emp_id','count'), leavers=('is_left','sum'))\nres['attrition_pct'] = (res['leavers'] / res['headcount'] * 100).round(1)\nres`,
    r: `e <- read.csv('/data/employees.csv')\nd <- read.csv('/data/departments.csv')\nm <- merge(e, d, by='dept_id')\nround(prop.table(table(m$dept_name, m$status), margin=1) * 100, 1)`,
    dax: `Attrition % = DIVIDE(CALCULATE(COUNTROWS(employees), employees[status] = "Left"), COUNTROWS(employees))`,
    powerQuery:
      'Add custom column IsLeft = if [status] = "Left" then 1 else 0, then Group By dept_name with Average of IsLeft.',
    comparison: 'R prop.table(table(...), margin=1) computes row-wise percentages in a single line!'
  },
  {
    id: 'cl-09',
    title: '9. Measuring Budget Utilization',
    businessContext:
      'Finance: compare actual expenditures against allocated budget per department.',
    sql: `SELECT b.dept_name, b.allocated_amount, SUM(x.amount) AS actual_spend,\n  ROUND(SUM(x.amount) * 100.0 / b.allocated_amount, 1) AS utilization_pct\nFROM budgets b\nJOIN expenditures x ON b.dept_name = x.dept_name\nGROUP BY b.dept_name, b.allocated_amount\nORDER BY utilization_pct DESC;`,
    python: `import pandas as pd\nb = pd.read_csv('/data/budgets.csv')\nx = pd.read_csv('/data/expenditures.csv')\nact = x.groupby('dept_name', as_index=False)['amount'].sum()\nres = b.merge(act, on='dept_name')\nres['utilization_pct'] = (res['amount'] / res['allocated_amount'] * 100).round(1)\nres[['dept_name', 'allocated_amount', 'amount', 'utilization_pct']]`,
    r: `b <- read.csv('/data/budgets.csv')\nx <- read.csv('/data/expenditures.csv')\nact <- aggregate(amount ~ dept_name, data=x, FUN=sum)\nres <- merge(b, act, by='dept_name')\nres$utilization_pct <- round(res$amount / res$allocated_amount * 100, 1)\nres[, c('dept_name', 'allocated_amount', 'amount', 'utilization_pct')]`,
    dax: `Utilization % = DIVIDE(SUM(expenditures[amount]), SUM(budgets[allocated_amount]))`,
    powerQuery:
      'Group expenditures by dept_name, Merge with budgets on dept_name, add Utilization column.',
    comparison:
      'Always aggregate expenditures to department grain BEFORE joining to budgets to avoid many-to-many inflation.'
  },
  {
    id: 'cl-10',
    title: '10. Identifying Data Quality Issues',
    businessContext:
      'Audit government KPI records for below-threshold Data Quality scores (< 92) or missing CSAT values.',
    sql: `SELECT e.entity_name, k.kpi_name, k.period, k.dq_score\nFROM kpi_performance k\nJOIN gov_entities e ON k.entity_id = e.entity_id\nWHERE k.dq_score < 92.0;`,
    python: `import pandas as pd\nk = pd.read_csv('/data/kpi_performance.csv')\ne = pd.read_csv('/data/gov_entities.csv')\nk.merge(e, on='entity_id').query('dq_score < 92.0')[['entity_name', 'kpi_name', 'period', 'dq_score']]`,
    r: `k <- read.csv('/data/kpi_performance.csv')\ne <- read.csv('/data/gov_entities.csv')\nm <- merge(k, e, by='entity_id')\nsubset(m, dq_score < 92.0, select=c('entity_name', 'kpi_name', 'period', 'dq_score'))`,
    dax: `DQ Flag = IF(kpi_performance[dq_score] < 92, "Audit Required", "Compliant")`,
    powerQuery: `Table.AddColumn(kpi_performance, "DQ_Flag", each if [dq_score] < 92 then "Audit Required" else "Compliant")`,
    comparison:
      'SQL/Python/R automated DQ checks can run in CI/CD or Fabric pipelines before data ever reaches Power BI.'
  }
];
