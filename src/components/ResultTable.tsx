import React from 'react';

interface ResultTableProps {
  columns?: string[];
  rows?: Array<Array<string | number | null>>;
}

export const ResultTable: React.FC<ResultTableProps> = ({ columns, rows }) => {
  if (!columns || columns.length === 0 || !rows) return null;

  return (
    <div className="w-full overflow-x-auto rounded border border-light-outline-variant dark:border-dark-outline-variant mt-2">
      <table className="w-full text-left border-collapse">
        <thead className="bg-light-surface-container dark:bg-dark-surface-container border-b border-light-outline-variant dark:border-dark-outline-variant">
          <tr>
            {columns.map((c, idx) => (
              <th
                key={`${c}-${idx}`}
                className="px-3 py-2 text-[12px] font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant tracking-wide whitespace-nowrap"
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-light-outline-variant/70 dark:divide-dark-outline-variant/70 bg-light-surface dark:bg-dark-surface">
          {rows.slice(0, 100).map((r, rIdx) => (
            <tr
              key={rIdx}
              className="hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low transition-colors"
            >
              {r.map((cell, cIdx) => (
                <td
                  key={cIdx}
                  className="px-3 py-1.5 font-mono text-[12px] text-light-on-surface dark:text-dark-on-surface tabular-nums whitespace-nowrap"
                >
                  {cell === null || cell === undefined ? (
                    <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant italic">
                      NULL
                    </span>
                  ) : (
                    String(cell)
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
