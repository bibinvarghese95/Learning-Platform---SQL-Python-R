import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { DATASETS, exportAllDatasetsToCSVMap } from '../../data/datasets';
import { ResultTable } from '../ResultTable';

export const DatasetExplorerView: React.FC = () => {
  const [dsKey, setDsKey] = useState<string>('retail');
  const ds = DATASETS[dsKey] || DATASETS.retail;
  const tblKeys = Object.keys(ds.tables);
  const [selectedTbl, setSelectedTbl] = useState<string | null>(null);
  const tblKey = selectedTbl && ds.tables[selectedTbl] ? selectedTbl : tblKeys[0];
  const tbl = ds.tables[tblKey];

  const handleDownloadCSV = (tableName: string) => {
    const files = exportAllDatasetsToCSVMap();
    const content = files[`${tableName}.csv`];
    if (!content) return;
    const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${tableName}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="font-headline text-[22px] font-semibold">Business Dataset Explorer</h1>
        <p className="text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
          Inspect schemas, primary/foreign keys, relationships, preview rows, and download CSVs.
        </p>
      </header>

      <div className="flex flex-wrap gap-1.5">
        {Object.values(DATASETS).map(d => (
          <button
            key={d.id}
            type="button"
            onClick={() => {
              setDsKey(d.id);
              setSelectedTbl(null);
            }}
            className={`px-3 py-1.5 rounded-sm text-[13px] font-medium border transition-colors whitespace-nowrap cursor-pointer ${
              d.id === dsKey
                ? 'bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary border-transparent'
                : 'bg-light-surface-container-low dark:bg-dark-surface-container-low border-light-outline-variant dark:border-dark-outline-variant hover:border-accent'
            }`}
          >
            {d.name}
          </button>
        ))}
      </div>

      <div className="p-4 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-2">
        <div className="font-title text-[15px] font-semibold">{ds.name}</div>
        <p className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {ds.description}
        </p>
        <div className="p-2.5 rounded-sm bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant font-mono text-[12px] overflow-x-auto">
          <strong>ERD:</strong> {ds.erd}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {tblKeys.map(k => (
            <button
              key={k}
              type="button"
              onClick={() => setSelectedTbl(k)}
              className={`px-3 py-1.5 rounded-sm font-mono text-[12px] border transition-colors whitespace-nowrap cursor-pointer ${
                k === tblKey
                  ? 'bg-light-secondary text-light-on-secondary dark:bg-dark-secondary dark:text-dark-on-secondary border-transparent'
                  : 'bg-light-surface-container-low dark:bg-dark-surface-container-low border-light-outline-variant dark:border-dark-outline-variant hover:border-accent'
              }`}
            >
              {k}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => handleDownloadCSV(tblKey)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-light-primary text-light-on-primary dark:bg-dark-primary dark:text-dark-on-primary text-[12px] font-medium hover:opacity-90 whitespace-nowrap cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Download {tblKey}.csv</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="p-4 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant">
          <h2 className="font-title text-[15px] font-semibold mb-2">Schema: {tblKey}</h2>
          <div className="divide-y divide-light-outline-variant/60 dark:divide-dark-outline-variant/60">
            {tbl.columns.map(c => (
              <div key={c.name} className="py-2 flex items-start justify-between gap-2">
                <div>
                  <div className="font-mono text-[12px] font-semibold">
                    {c.name}{' '}
                    {c.key && (
                      <span className="ml-1 px-1.5 py-0.5 rounded bg-light-primary-container text-light-on-primary-container dark:bg-dark-primary-container dark:text-dark-on-primary-container text-[10px]">
                        {c.key}
                      </span>
                    )}
                  </div>
                  <div className="text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {c.desc}
                  </div>
                </div>
                <span className="font-mono text-[12px] text-light-secondary dark:text-dark-secondary shrink-0">
                  {c.type}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2">
          <h2 className="font-title text-[15px] font-semibold mb-2">
            Table Preview ({tbl.rows.length} rows)
          </h2>
          <ResultTable columns={tbl.columns.map(c => c.name)} rows={tbl.rows} />
        </div>
      </div>
    </div>
  );
};
