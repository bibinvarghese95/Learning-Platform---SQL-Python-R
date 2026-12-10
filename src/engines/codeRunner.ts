import { DATASETS, exportAllDatasetsToCSVMap } from '../data/datasets';
import { CodeLanguage, EngineStatusState, RunResult } from '../types/datalab';

interface SqlJsStatement {
  run: (values: Array<string | number | null>) => void;
  free: () => void;
}

interface SqlJsDatabase {
  run: (sql: string) => void;
  prepare: (sql: string) => SqlJsStatement;
  exec: (sql: string) => Array<{ columns: string[]; values: Array<Array<string | number | null>> }>;
}

interface SqlJsModule {
  Database: new () => SqlJsDatabase;
}

interface PyodideModule {
  loadPackage: (pkgs: string[]) => Promise<void>;
  FS: {
    mkdir: (path: string) => void;
    writeFile: (path: string, data: string) => void;
  };
  globals: {
    set: (name: string, val: unknown) => void;
  };
  runPythonAsync: (code: string) => Promise<string>;
}

interface WebRShelter {
  captureR: (
    code: string,
    opts: { withAutoprint: boolean; captureStreams: boolean; captureConditions: boolean }
  ) => Promise<{ output: Array<{ data: string }> }>;
  purge: () => void;
}

interface WebRInstance {
  init: () => Promise<void>;
  FS: {
    mkdir: (path: string) => Promise<void>;
    writeFile: (path: string, data: Uint8Array) => Promise<void>;
  };
  Shelter: new () => Promise<WebRShelter>;
}

declare global {
  interface Window {
    initSqlJs?: (opts: { locateFile: (file: string) => string }) => Promise<SqlJsModule>;
    loadPyodide?: (opts: { indexURL: string }) => Promise<PyodideModule>;
  }
}

export interface EngineStatuses {
  sql: { state: EngineStatusState; label: string };
  python: { state: EngineStatusState; label: string };
  r: { state: EngineStatusState; label: string };
}

type StatusListener = (statuses: EngineStatuses) => void;

const currentStatuses: EngineStatuses = {
  sql: { state: 'idle', label: 'SQL: Init' },
  python: { state: 'idle', label: 'Py: Lazy' },
  r: { state: 'idle', label: 'R: Lazy' }
};

const listeners = new Set<StatusListener>();

export function subscribeEngineStatuses(fn: StatusListener): () => void {
  listeners.add(fn);
  fn({ ...currentStatuses });
  return () => {
    listeners.delete(fn);
  };
}

function updateStatus(lang: CodeLanguage, state: EngineStatusState, label: string): void {
  currentStatuses[lang] = { state, label };
  const snapshot: EngineStatuses = {
    sql: { ...currentStatuses.sql },
    python: { ...currentStatuses.python },
    r: { ...currentStatuses.r }
  };
  listeners.forEach(fn => fn(snapshot));
}

let sqlDb: SqlJsDatabase | null = null;
let sqlLoading: Promise<SqlJsDatabase> | null = null;
let pyodideInstance: PyodideModule | null = null;
let pyodideLoading: Promise<PyodideModule> | null = null;
let webrInstance: WebRInstance | null = null;
let webrLoading: Promise<WebRInstance> | null = null;

export async function initSQL(): Promise<SqlJsDatabase> {
  if (sqlDb) return sqlDb;
  if (sqlLoading) return sqlLoading;

  updateStatus('sql', 'loading', 'SQL: Loading');
  sqlLoading = (async () => {
    try {
      if (!window.initSqlJs) {
        await new Promise<void>((resolve, reject) => {
          const s = document.createElement('script');
          s.src = 'https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/sql-wasm.js';
          s.onload = () => resolve();
          s.onerror = () => reject(new Error('Failed to load SQL.js script'));
          document.head.appendChild(s);
        });
      }
      if (!window.initSqlJs) {
        throw new Error('SQL.js initializer unavailable');
      }
      const SQL = await window.initSqlJs({
        locateFile: file => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/${file}`
      });
      const db = new SQL.Database();
      Object.values(DATASETS).forEach(ds => {
        Object.entries(ds.tables).forEach(([tableName, tbl]) => {
          const colDefs = tbl.columns.map(c => `${c.name} ${c.type}`).join(', ');
          db.run(`CREATE TABLE IF NOT EXISTS ${tableName} (${colDefs});`);
          const placeholders = tbl.columns.map(() => '?').join(', ');
          const stmt = db.prepare(`INSERT INTO ${tableName} VALUES (${placeholders});`);
          tbl.rows.forEach(r => stmt.run(r));
          stmt.free();
        });
      });
      sqlDb = db;
      updateStatus('sql', 'ready', 'SQL: Ready');
      return db;
    } catch (err) {
      sqlLoading = null;
      updateStatus('sql', 'error', 'SQL: Offline');
      throw err;
    }
  })();
  return sqlLoading;
}

export async function ensurePyodide(): Promise<PyodideModule> {
  if (pyodideInstance) return pyodideInstance;
  if (pyodideLoading) return pyodideLoading;

  updateStatus('python', 'loading', 'Py: Loading...');
  pyodideLoading = (async () => {
    try {
      if (!window.loadPyodide) {
        await new Promise<void>((resolve, reject) => {
          const s = document.createElement('script');
          s.src = 'https://cdn.jsdelivr.net/pyodide/v0.26.2/full/pyodide.js';
          s.onload = () => resolve();
          s.onerror = () => reject(new Error('Failed to load Pyodide CDN'));
          document.head.appendChild(s);
        });
      }
      if (!window.loadPyodide) {
        throw new Error('Pyodide initializer unavailable');
      }
      const py = await window.loadPyodide({
        indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.2/full/'
      });
      await py.loadPackage(['numpy', 'pandas']);
      try {
        py.FS.mkdir('/data');
      } catch {
        // Directory may already exist
      }
      const csvs = exportAllDatasetsToCSVMap();
      Object.entries(csvs).forEach(([fname, content]) => {
        py.FS.writeFile(`/data/${fname}`, content);
      });
      pyodideInstance = py;
      updateStatus('python', 'ready', 'Py: Ready');
      return py;
    } catch (err) {
      pyodideLoading = null;
      updateStatus('python', 'error', 'Py: Error');
      throw err;
    }
  })();
  return pyodideLoading;
}

export async function ensureWebR(): Promise<WebRInstance> {
  if (webrInstance) return webrInstance;
  if (webrLoading) return webrLoading;

  updateStatus('r', 'loading', 'R: Loading...');
  webrLoading = (async () => {
    try {
      const webrUrl = 'https://webr.r-wasm.org/v0.4.2/webr.mjs';
      const mod = (await import(/* @vite-ignore */ webrUrl)) as {
        WebR: new () => WebRInstance;
      };
      const wr = new mod.WebR();
      await wr.init();
      try {
        await wr.FS.mkdir('/data');
      } catch {
        // Ignore if /data already exists
      }
      const csvs = exportAllDatasetsToCSVMap();
      for (const [fname, content] of Object.entries(csvs)) {
        await wr.FS.writeFile(`/data/${fname}`, new TextEncoder().encode(content));
      }
      webrInstance = wr;
      updateStatus('r', 'ready', 'R: Ready');
      return wr;
    } catch (err) {
      webrLoading = null;
      updateStatus('r', 'error', 'R: Error');
      throw err;
    }
  })();
  return webrLoading;
}

export function explainSQLError(msg: string): string {
  if (/no such column/i.test(msg)) {
    return 'Tip: Check your column spelling or table alias. Use the Dataset Explorer to verify exact column names.';
  }
  if (/no such table/i.test(msg)) {
    return 'Tip: Verify the table name (e.g., orders, order_items, customers, employees, kpi_performance).';
  }
  if (/syntax error/i.test(msg)) {
    return 'Tip: Check for missing commas, unclosed quotes, or clause order (SELECT -> FROM -> WHERE -> GROUP BY -> HAVING -> ORDER BY -> LIMIT).';
  }
  if (/ambiguous column/i.test(msg)) {
    return 'Tip: Both joined tables share this column name. Prefix it with a table alias like o.customer_id.';
  }
  return 'Review your SQL syntax and table/column names.';
}

export function explainPythonError(msg: string): string {
  if (/KeyError/i.test(msg)) {
    return 'Tip: A DataFrame column name was not found. Check df.columns to see exact column names.';
  }
  if (/IndentationError/i.test(msg)) {
    return 'Tip: Python uses consistent 2- or 4-space indentation for blocks inside loops, functions, and if statements.';
  }
  if (/NameError/i.test(msg)) {
    return 'Tip: A variable or function name is referenced before being defined or imported.';
  }
  return 'Check the traceback line number and verify your variable types and DataFrame columns.';
}

export function explainRError(msg: string): string {
  if (/object .* not found/i.test(msg)) {
    return 'Tip: Variable or column not found. Remember R is case-sensitive and uses <- for assignment.';
  }
  if (/unexpected symbol/i.test(msg)) {
    return 'Tip: Check for missing commas, parentheses, or unclosed quotes.';
  }
  return 'Check R syntax, parentheses, and data frame column names.';
}

export async function runCode(lang: CodeLanguage, code: string): Promise<RunResult> {
  const t0 = performance.now();

  if (lang === 'sql') {
    try {
      const db = await initSQL();
      const results = db.exec(code);
      const ms = Math.round(performance.now() - t0);
      if (!results || results.length === 0) {
        return {
          ok: true,
          columns: [],
          rows: [],
          stdout: 'Query executed successfully (0 rows returned).',
          ms
        };
      }
      const last = results[results.length - 1];
      return {
        ok: true,
        columns: last.columns,
        rows: last.values,
        stdout: `Returned ${last.values.length} row(s) in ${ms} ms.`,
        ms
      };
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      return {
        ok: false,
        error: message,
        explanation: explainSQLError(message)
      };
    }
  }

  if (lang === 'python') {
    try {
      const py = await ensurePyodide();
      py.globals.set('__user_code__', code);
      const wrapper = `
import io, sys, json, traceback
import pandas as pd
import numpy as np

__buf__ = io.StringIO()
__old_stdout__ = sys.stdout
sys.stdout = __buf__
__res_table__ = None
__err__ = None
try:
    __ns__ = {'pd': pd, 'np': np}
    __lines__ = __user_code__.strip().splitlines()
    if __lines__:
        exec('\\n'.join(__lines__), __ns__)
        try:
            __last__ = eval(__lines__[-1], __ns__)
            if isinstance(__last__, pd.DataFrame):
                __res_table__ = {'columns': [str(c) for c in __last__.columns], 'rows': json.loads(__last__.fillna('NULL').to_json(orient='values'))}
            elif isinstance(__last__, pd.Series):
                __df__ = __last__.reset_index()
                __res_table__ = {'columns': [str(c) for c in __df__.columns], 'rows': json.loads(__df__.fillna('NULL').to_json(orient='values'))}
            elif __last__ is not None and not __buf__.getvalue().strip():
                print(repr(__last__))
        except Exception:
            pass
except Exception:
    __err__ = traceback.format_exc()
finally:
    sys.stdout = __old_stdout__

json.dumps({'stdout': __buf__.getvalue(), 'table': __res_table__, 'error': __err__})
`;
      const outJson = await py.runPythonAsync(wrapper);
      const out = JSON.parse(outJson) as {
        stdout: string;
        table: { columns: string[]; rows: Array<Array<string | number | null>> } | null;
        error: string | null;
      };
      const ms = Math.round(performance.now() - t0);
      if (out.error) {
        return {
          ok: false,
          error: out.error,
          explanation: explainPythonError(out.error)
        };
      }
      return {
        ok: true,
        columns: out.table ? out.table.columns : [],
        rows: out.table ? out.table.rows : [],
        stdout:
          out.stdout ||
          (out.table
            ? `DataFrame (${out.table.rows.length} rows) in ${ms} ms.`
            : `Executed in ${ms} ms.`),
        ms
      };
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      return {
        ok: false,
        error: message,
        explanation: 'Ensure your browser has internet access to load Pyodide WebAssembly.'
      };
    }
  }

  try {
    const wr = await ensureWebR();
    const shelter = await new wr.Shelter();
    try {
      const res = await shelter.captureR(code, {
        withAutoprint: true,
        captureStreams: true,
        captureConditions: true
      });
      const ms = Math.round(performance.now() - t0);
      const lines = res.output.map(o => o.data).join('\n');
      return {
        ok: true,
        columns: [],
        rows: [],
        stdout: lines || `Executed in ${ms} ms.`,
        ms
      };
    } finally {
      shelter.purge();
    }
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return {
      ok: false,
      error: message,
      explanation: explainRError(message)
    };
  }
}

export function normalizeResultSignature(res: RunResult | null | undefined): string | null {
  if (!res || !res.ok) return null;
  if (res.rows && res.rows.length > 0) {
    return JSON.stringify(
      res.rows.map(r => r.map(v => (v === null ? null : String(v).trim())))
    );
  }
  return (res.stdout || '').trim();
}
