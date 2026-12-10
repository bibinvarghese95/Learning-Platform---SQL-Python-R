import React, { useState } from 'react';
import { CodeLanguage } from '../../types/datalab';
import { CodeRunnerIDE } from '../CodeRunnerIDE';

interface PlaygroundViewProps {
  onRunRecorded: (lang: CodeLanguage, code: string) => void;
  onToast: (msg: string) => void;
}

const STARTERS: Record<CodeLanguage, string> = {
  sql: `-- Live SQLite 3.x Playground (all 12 business tables loaded)\nSELECT p.category, COUNT(oi.order_item_id) AS items_sold, SUM(oi.line_total) AS total_sales\nFROM order_items oi\nJOIN products p ON oi.product_id = p.product_id\nGROUP BY p.category\nORDER BY total_sales DESC;`,
  python: `# Live Python 3.12 + Pandas Playground (/data/*.csv loaded)\nimport pandas as pd\no = pd.read_csv('/data/orders.csv')\no.groupby('status', as_index=False)['total_amount'].agg(['count', 'sum'])`,
  r: `# Live R 4.x (WebR) Playground (/data/*.csv loaded)\no <- read.csv('/data/orders.csv')\naggregate(total_amount ~ status, data = o, FUN = sum)`
};

export const PlaygroundView: React.FC<PlaygroundViewProps> = ({
  onRunRecorded,
  onToast
}) => {
  const [activeLang, setActiveLang] = useState<CodeLanguage>('sql');

  return (
    <div className="flex flex-col gap-4">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-[22px] font-semibold">
            Multi-Language Coding Playground
          </h1>
          <p className="text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Experiment freely with SQL, Python (Pandas/NumPy), and R against all 5 business
            datasets.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-sm bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
          {(['sql', 'python', 'r'] as CodeLanguage[]).map(l => (
            <button
              key={l}
              type="button"
              onClick={() => setActiveLang(l)}
              className={`px-3 py-1.5 rounded-sm text-[13px] font-medium uppercase whitespace-nowrap cursor-pointer transition-colors ${
                activeLang === l
                  ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              {l}
            </button>
          ))}
        </div>
      </header>

      <CodeRunnerIDE
        lang={activeLang}
        starterCode={STARTERS[activeLang]}
        onRunRecorded={onRunRecorded}
        onToast={onToast}
      />
    </div>
  );
};
