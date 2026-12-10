import { Dataset } from '../types/datalab';

export const DATASETS: Record<string, Dataset> = {
  retail: {
    id: 'retail',
    name: 'Retail & E-Commerce',
    description: 'Omnichannel retail transactions across UAE & GCC stores, product catalog, and customer segments.',
    erd: 'customers (customer_id) ──< orders (order_id) ──< order_items >── products (product_id) | stores (store_id) ──< orders',
    tables: {
      customers: {
        description: 'Registered retail and e-commerce customers.',
        columns: [
          { name: 'customer_id', type: 'INTEGER', key: 'PK', desc: 'Unique customer ID' },
          { name: 'customer_name', type: 'TEXT', key: '', desc: 'Full name' },
          { name: 'city', type: 'TEXT', key: '', desc: 'City of residence' },
          { name: 'segment', type: 'TEXT', key: '', desc: 'Consumer, Corporate, or VIP' },
          { name: 'signup_date', type: 'TEXT', key: '', desc: 'Account creation date (YYYY-MM-DD)' }
        ],
        rows: [
          [1, 'Amina Al Mansoori', 'Dubai', 'VIP', '2023-01-15'],
          [2, 'Rohan Mehta', 'Abu Dhabi', 'Corporate', '2023-02-20'],
          [3, 'Sarah Jenkins', 'Dubai', 'Consumer', '2023-04-11'],
          [4, 'Khalid Al Hashimi', 'Sharjah', 'VIP', '2023-06-05'],
          [5, 'Priya Nair', 'Dubai', 'Consumer', '2023-08-19'],
          [6, 'Omar Farooq', 'Abu Dhabi', 'Corporate', '2024-01-09'],
          [7, 'Lina Haddad', null, 'Consumer', '2024-03-14'],
          [8, 'Tariq Zayed', 'Dubai', 'Consumer', '2024-05-22']
        ]
      },
      products: {
        description: 'Product catalog with category, unit cost, and list price.',
        columns: [
          { name: 'product_id', type: 'INTEGER', key: 'PK', desc: 'Unique product ID' },
          { name: 'product_name', type: 'TEXT', key: '', desc: 'Product title' },
          { name: 'category', type: 'TEXT', key: '', desc: 'Product category' },
          { name: 'unit_cost', type: 'REAL', key: '', desc: 'Wholesale unit cost (AED)' },
          { name: 'unit_price', type: 'REAL', key: '', desc: 'Retail selling price (AED)' }
        ],
        rows: [
          [101, 'ProBook 15 Laptop', 'Electronics', 2800.0, 3999.0],
          [102, 'NoiseCancel Headphones', 'Electronics', 420.0, 799.0],
          [103, 'Ergonomic Mesh Chair', 'Furniture', 650.0, 1199.0],
          [104, 'Standing Desk Frame', 'Furniture', 900.0, 1650.0],
          [105, 'USB-C Hub 8-in-1', 'Accessories', 95.0, 229.0],
          [106, 'Mechanical Keyboard', 'Accessories', 180.0, 399.0],
          [107, '27-inch 4K Monitor', 'Electronics', 1100.0, 1899.0]
        ]
      },
      stores: {
        description: 'Physical stores and online storefront channel.',
        columns: [
          { name: 'store_id', type: 'INTEGER', key: 'PK', desc: 'Unique store ID' },
          { name: 'store_name', type: 'TEXT', key: '', desc: 'Branch or channel name' },
          { name: 'emirate', type: 'TEXT', key: '', desc: 'Location emirate' },
          { name: 'channel', type: 'TEXT', key: '', desc: 'In-Store or Online' }
        ],
        rows: [
          [1, 'Dubai Mall Flagship', 'Dubai', 'In-Store'],
          [2, 'Yas Mall Branch', 'Abu Dhabi', 'In-Store'],
          [3, 'DataLab E-Store', 'UAE-Wide', 'Online']
        ]
      },
      orders: {
        description: 'Customer order headers with dates and totals.',
        columns: [
          { name: 'order_id', type: 'INTEGER', key: 'PK', desc: 'Unique order ID' },
          { name: 'customer_id', type: 'INTEGER', key: 'FK', desc: 'References customers(customer_id)' },
          { name: 'store_id', type: 'INTEGER', key: 'FK', desc: 'References stores(store_id)' },
          { name: 'order_date', type: 'TEXT', key: '', desc: 'Order date (YYYY-MM-DD)' },
          { name: 'status', type: 'TEXT', key: '', desc: 'Completed, Returned, or Pending' },
          { name: 'total_amount', type: 'REAL', key: '', desc: 'Order total (AED)' }
        ],
        rows: [
          [1001, 1, 1, '2024-01-12', 'Completed', 4798.0],
          [1002, 2, 3, '2024-01-18', 'Completed', 2849.0],
          [1003, 3, 3, '2024-02-05', 'Completed', 1028.0],
          [1004, 1, 1, '2024-02-19', 'Completed', 1899.0],
          [1005, 4, 2, '2024-03-08', 'Completed', 5649.0],
          [1006, 5, 3, '2024-03-22', 'Returned', 399.0],
          [1007, 6, 2, '2024-04-14', 'Completed', 3999.0],
          [1008, 2, 3, '2025-01-15', 'Completed', 5898.0],
          [1009, 1, 1, '2025-02-10', 'Completed', 2698.0],
          [1010, 4, 3, '2025-03-04', 'Completed', 3549.0],
          [1011, 7, 3, '2025-03-19', 'Completed', 628.0],
          [1012, 8, 1, '2025-04-02', 'Pending', 1199.0]
        ]
      },
      order_items: {
        description: 'Line items per order.',
        columns: [
          { name: 'order_item_id', type: 'INTEGER', key: 'PK', desc: 'Line item ID' },
          { name: 'order_id', type: 'INTEGER', key: 'FK', desc: 'References orders(order_id)' },
          { name: 'product_id', type: 'INTEGER', key: 'FK', desc: 'References products(product_id)' },
          { name: 'quantity', type: 'INTEGER', key: '', desc: 'Units purchased' },
          { name: 'line_total', type: 'REAL', key: '', desc: 'Quantity * unit_price' }
        ],
        rows: [
          [1, 1001, 101, 1, 3999.0],
          [2, 1001, 102, 1, 799.0],
          [3, 1002, 103, 1, 1199.0],
          [4, 1002, 104, 1, 1650.0],
          [5, 1003, 105, 2, 458.0],
          [6, 1003, 106, 1, 399.0],
          [7, 1004, 107, 1, 1899.0],
          [8, 1005, 101, 1, 3999.0],
          [9, 1005, 104, 1, 1650.0],
          [10, 1006, 106, 1, 399.0],
          [11, 1007, 101, 1, 3999.0],
          [12, 1008, 101, 1, 3999.0],
          [13, 1008, 107, 1, 1899.0],
          [14, 1009, 107, 1, 1899.0],
          [15, 1009, 102, 1, 799.0],
          [16, 1010, 107, 1, 1899.0],
          [17, 1010, 104, 1, 1650.0],
          [18, 1011, 105, 1, 229.0],
          [19, 1011, 106, 1, 399.0],
          [20, 1012, 103, 1, 1199.0]
        ]
      }
    }
  },
  hr: {
    id: 'hr',
    name: 'Human Resources',
    description: 'Workforce headcount, salaries, performance ratings, and employee attrition records.',
    erd: 'departments (dept_id) ──< employees (emp_id) ──< performance_reviews',
    tables: {
      departments: {
        description: 'Organizational departments and cost centers.',
        columns: [
          { name: 'dept_id', type: 'INTEGER', key: 'PK', desc: 'Department ID' },
          { name: 'dept_name', type: 'TEXT', key: '', desc: 'Department name' },
          { name: 'head_name', type: 'TEXT', key: '', desc: 'Department head' }
        ],
        rows: [
          [10, 'Data & BI', 'Bibin Varghese'],
          [20, 'Finance', 'Nadia Al Suwaidi'],
          [30, 'Sales', 'Marcus Vance'],
          [40, 'Operations', 'Fatima Hassan'],
          [50, 'Human Resources', 'David Chen']
        ]
      },
      employees: {
        description: 'Employee master table including manager hierarchy and attrition flag.',
        columns: [
          { name: 'emp_id', type: 'INTEGER', key: 'PK', desc: 'Employee ID' },
          { name: 'emp_name', type: 'TEXT', key: '', desc: 'Full name' },
          { name: 'dept_id', type: 'INTEGER', key: 'FK', desc: 'References departments(dept_id)' },
          { name: 'manager_id', type: 'INTEGER', key: 'FK', desc: 'Self-join to employees(emp_id)' },
          { name: 'role_title', type: 'TEXT', key: '', desc: 'Job title' },
          { name: 'salary', type: 'REAL', key: '', desc: 'Monthly salary (AED)' },
          { name: 'hire_date', type: 'TEXT', key: '', desc: 'Joining date' },
          { name: 'status', type: 'TEXT', key: '', desc: 'Active or Left' }
        ],
        rows: [
          [1, 'Bibin Varghese', 10, null, 'Lead BI Architect', 34000, '2020-03-01', 'Active'],
          [2, 'Ayesha Khan', 10, 1, 'Senior Data Analyst', 24000, '2021-07-15', 'Active'],
          [3, 'Samir Patel', 10, 1, 'Data Engineer', 22000, '2022-02-10', 'Left'],
          [4, 'Nadia Al Suwaidi', 20, null, 'Finance Director', 38000, '2019-11-01', 'Active'],
          [5, 'Youssef Ibrahim', 20, 4, 'Financial Analyst', 18000, '2022-09-01', 'Active'],
          [6, 'Marcus Vance', 30, null, 'VP Sales', 36000, '2020-01-15', 'Active'],
          [7, 'Elena Rostova', 30, 6, 'Account Executive', 19500, '2023-01-10', 'Left'],
          [8, 'Zaid Al Qasimi', 30, 6, 'Account Executive', 20000, '2022-05-20', 'Active'],
          [9, 'Fatima Hassan', 40, null, 'Operations Lead', 29000, '2021-04-12', 'Active'],
          [10, 'Karan Malhotra', 40, 9, 'Supply Chain Analyst', 17500, '2023-06-01', 'Left']
        ]
      },
      performance_reviews: {
        description: 'Annual performance scores (1.0 to 5.0).',
        columns: [
          { name: 'review_id', type: 'INTEGER', key: 'PK', desc: 'Review ID' },
          { name: 'emp_id', type: 'INTEGER', key: 'FK', desc: 'References employees(emp_id)' },
          { name: 'review_year', type: 'INTEGER', key: '', desc: 'Review year' },
          { name: 'rating', type: 'REAL', key: '', desc: 'Performance score (1-5)' },
          { name: 'training_hours', type: 'INTEGER', key: '', desc: 'Completed training hours' }
        ],
        rows: [
          [1, 1, 2024, 4.9, 45],
          [2, 2, 2024, 4.6, 38],
          [3, 3, 2024, 3.8, 12],
          [4, 4, 2024, 4.7, 30],
          [5, 5, 2024, 4.2, 25],
          [6, 6, 2024, 4.5, 20],
          [7, 7, 2024, 3.4, 8],
          [8, 8, 2024, 4.3, 28],
          [9, 9, 2024, 4.4, 32],
          [10, 10, 2024, 3.5, 10]
        ]
      }
    }
  },
  finance: {
    id: 'finance',
    name: 'Finance & Procurement',
    description: 'Departmental annual budgets, actual expenditures, suppliers, and invoice payments.',
    erd: 'budgets (dept_name, fiscal_year) ──< expenditures',
    tables: {
      budgets: {
        description: 'Approved annual department budgets.',
        columns: [
          { name: 'budget_id', type: 'INTEGER', key: 'PK', desc: 'Budget ID' },
          { name: 'dept_name', type: 'TEXT', key: '', desc: 'Department' },
          { name: 'fiscal_year', type: 'INTEGER', key: '', desc: 'Fiscal year' },
          { name: 'allocated_amount', type: 'REAL', key: '', desc: 'Approved budget (AED)' }
        ],
        rows: [
          [1, 'Data & BI', 2024, 1200000],
          [2, 'Finance', 2024, 650000],
          [3, 'Sales', 2024, 950000],
          [4, 'Operations', 2024, 1500000],
          [5, 'Human Resources', 2024, 480000]
        ]
      },
      expenditures: {
        description: 'Actual spend transactions against departmental budgets.',
        columns: [
          { name: 'exp_id', type: 'INTEGER', key: 'PK', desc: 'Expenditure ID' },
          { name: 'dept_name', type: 'TEXT', key: '', desc: 'Department' },
          { name: 'category', type: 'TEXT', key: '', desc: 'Cloud, Software, Consulting, Travel' },
          { name: 'spend_date', type: 'TEXT', key: '', desc: 'Transaction date' },
          { name: 'amount', type: 'REAL', key: '', desc: 'Spend amount (AED)' }
        ],
        rows: [
          [1, 'Data & BI', 'Cloud', '2024-01-15', 280000],
          [2, 'Data & BI', 'Software', '2024-03-10', 340000],
          [3, 'Data & BI', 'Consulting', '2024-06-20', 410000],
          [4, 'Finance', 'Software', '2024-02-12', 190000],
          [5, 'Finance', 'Consulting', '2024-05-18', 240000],
          [6, 'Sales', 'Travel', '2024-04-05', 310000],
          [7, 'Sales', 'Software', '2024-07-22', 290000],
          [8, 'Operations', 'Cloud', '2024-03-19', 620000],
          [9, 'Operations', 'Consulting', '2024-08-11', 790000],
          [10, 'Human Resources', 'Software', '2024-02-28', 210000]
        ]
      }
    }
  },
  government: {
    id: 'government',
    name: 'Government KPI Reporting',
    description: 'Public sector entities, strategic KPI targets, actuals, and data quality audit scores.',
    erd: 'gov_entities (entity_id) ──< kpi_performance',
    tables: {
      gov_entities: {
        description: 'Government authorities and service entities.',
        columns: [
          { name: 'entity_id', type: 'INTEGER', key: 'PK', desc: 'Entity ID' },
          { name: 'entity_name', type: 'TEXT', key: '', desc: 'Entity name' },
          { name: 'vertical', type: 'TEXT', key: '', desc: 'Transport, Health, Digital, Economy' }
        ],
        rows: [
          [1, 'Smart Mobility Authority', 'Transport'],
          [2, 'Digital Services Council', 'Digital'],
          [3, 'Public Health Directorate', 'Health'],
          [4, 'Trade & Licensing Bureau', 'Economy']
        ]
      },
      kpi_performance: {
        description: 'Quarterly KPI targets, actuals, and data quality scores.',
        columns: [
          { name: 'record_id', type: 'INTEGER', key: 'PK', desc: 'Record ID' },
          { name: 'entity_id', type: 'INTEGER', key: 'FK', desc: 'References gov_entities(entity_id)' },
          { name: 'kpi_name', type: 'TEXT', key: '', desc: 'KPI metric name' },
          { name: 'period', type: 'TEXT', key: '', desc: 'Quarter (e.g. 2024-Q4)' },
          { name: 'target_value', type: 'REAL', key: '', desc: 'Target %' },
          { name: 'actual_value', type: 'REAL', key: '', desc: 'Actual %' },
          { name: 'dq_score', type: 'REAL', key: '', desc: 'Data Quality score (0-100)' }
        ],
        rows: [
          [1, 1, 'On-Time Transit Rate', '2024-Q3', 92.0, 91.2, 96.5],
          [2, 1, 'On-Time Transit Rate', '2024-Q4', 93.0, 94.1, 97.0],
          [3, 2, 'Digital Adoption Rate', '2024-Q3', 85.0, 88.4, 98.2],
          [4, 2, 'Digital Adoption Rate', '2024-Q4', 88.0, 91.5, 98.8],
          [5, 3, 'Clinic Wait Time SLA', '2024-Q3', 90.0, 84.5, 89.0],
          [6, 3, 'Clinic Wait Time SLA', '2024-Q4', 90.0, 87.2, 91.5],
          [7, 4, 'License Approval <24h', '2024-Q3', 95.0, 96.0, 94.0],
          [8, 4, 'License Approval <24h', '2024-Q4', 95.0, 93.8, 95.2]
        ]
      }
    }
  },
  service: {
    id: 'service',
    name: 'Customer Service & SLA',
    description: 'Support tickets, resolution times, SLA compliance, and CSAT survey scores.',
    erd: 'service_requests (ticket_id)',
    tables: {
      service_requests: {
        description: 'Customer service tickets with priority and SLA resolution metrics.',
        columns: [
          { name: 'ticket_id', type: 'INTEGER', key: 'PK', desc: 'Ticket ID' },
          { name: 'channel', type: 'TEXT', key: '', desc: 'Email, Phone, Portal' },
          { name: 'priority', type: 'TEXT', key: '', desc: 'High, Medium, Low' },
          { name: 'resolution_hours', type: 'REAL', key: '', desc: 'Hours to resolve' },
          { name: 'sla_met', type: 'INTEGER', key: '', desc: '1 if within SLA, 0 if breached' },
          { name: 'csat_score', type: 'INTEGER', key: '', desc: 'Survey rating (1-5, nullable)' }
        ],
        rows: [
          [501, 'Portal', 'High', 3.5, 1, 5],
          [502, 'Phone', 'High', 6.2, 0, 2],
          [503, 'Email', 'Medium', 12.0, 1, 4],
          [504, 'Portal', 'Low', 18.5, 1, null],
          [505, 'Phone', 'High', 2.8, 1, 5],
          [506, 'Email', 'Medium', 26.0, 0, 3],
          [507, 'Portal', 'Medium', 9.5, 1, 4],
          [508, 'Email', 'Low', 14.0, 1, 5]
        ]
      }
    }
  }
};

export function exportAllDatasetsToCSVMap(): Record<string, string> {
  const files: Record<string, string> = {};
  Object.values(DATASETS).forEach(ds => {
    Object.entries(ds.tables).forEach(([tableName, tbl]) => {
      const header = tbl.columns.map(c => c.name).join(',');
      const lines = tbl.rows.map(r =>
        r
          .map(v => {
            if (v === null || v === undefined) return '';
            const s = String(v);
            return s.includes(',') ? `"${s}"` : s;
          })
          .join(',')
      );
      files[`${tableName}.csv`] = [header, ...lines].join('\n');
    });
  });
  return files;
}
