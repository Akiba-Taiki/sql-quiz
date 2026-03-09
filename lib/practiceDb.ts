// @ts-ignore
import type { Database } from 'sql.js'

// シングルトンDB
let dbInstance: Database | null = null

const CREATE_SQL = `
CREATE TABLE departments (
  dept_no INTEGER PRIMARY KEY,
  dept_name TEXT,
  location TEXT
);
INSERT INTO departments VALUES (10, '営業部', '東京');
INSERT INTO departments VALUES (20, '開発部', '大阪');
INSERT INTO departments VALUES (30, '人事部', '東京');
INSERT INTO departments VALUES (40, '経理部', '名古屋');

CREATE TABLE employees (
  emp_no TEXT PRIMARY KEY,
  emp_name TEXT,
  dept_no INTEGER,
  salary INTEGER,
  hire_date TEXT
);
INSERT INTO employees VALUES ('E001', '田中 太郎',   10, 320000, '2018-04-01');
INSERT INTO employees VALUES ('E002', '鈴木 花子',   20, 480000, '2015-07-01');
INSERT INTO employees VALUES ('E003', '佐藤 一郎',   10, 290000, '2020-04-01');
INSERT INTO employees VALUES ('E004', '山田 美咲',   30, 350000, '2019-01-15');
INSERT INTO employees VALUES ('E005', '伊藤 健太',   20, 510000, '2013-04-01');
INSERT INTO employees VALUES ('E006', '渡辺 さくら', 40, 380000, '2017-10-01');
INSERT INTO employees VALUES ('E007', '中村 拓也',   10, 420000, '2016-04-01');
INSERT INTO employees VALUES ('E008', '小林 あおい', NULL, 300000, '2022-04-01');
INSERT INTO employees VALUES ('E009', '加藤 誠',     20, 460000, '2014-04-01');
INSERT INTO employees VALUES ('E010', '吉田 りな',   30, 330000, '2021-04-01');

CREATE TABLE products (
  product_id TEXT PRIMARY KEY,
  product_name TEXT,
  category TEXT,
  price INTEGER,
  stock INTEGER
);
INSERT INTO products VALUES ('P001', 'ノートPC',       '電子機器', 150000, 20);
INSERT INTO products VALUES ('P002', 'マウス',         '電子機器',   3000, 100);
INSERT INTO products VALUES ('P003', 'オフィスチェア', '家具',      45000, 15);
INSERT INTO products VALUES ('P004', 'デスク',         '家具',      80000, 8);
INSERT INTO products VALUES ('P005', 'モニター',       '電子機器',  60000, 30);
INSERT INTO products VALUES ('P006', 'キーボード',     '電子機器',   8000, 80);
INSERT INTO products VALUES ('P007', '本棚',           '家具',      25000, 12);
INSERT INTO products VALUES ('P008', 'Webカメラ',      '電子機器',  12000, 45);

CREATE TABLE sales (
  sale_id TEXT PRIMARY KEY,
  product_id TEXT,
  quantity INTEGER,
  sale_date TEXT,
  emp_no TEXT
);
INSERT INTO sales VALUES ('S001', 'P001', 2, '2024-01-15', 'E001');
INSERT INTO sales VALUES ('S002', 'P002', 5, '2024-01-20', 'E003');
INSERT INTO sales VALUES ('S003', 'P003', 1, '2024-02-01', 'E007');
INSERT INTO sales VALUES ('S004', 'P001', 1, '2024-02-10', 'E001');
INSERT INTO sales VALUES ('S005', 'P005', 3, '2024-02-15', 'E003');
INSERT INTO sales VALUES ('S006', 'P006', 10, '2024-03-01', 'E007');
INSERT INTO sales VALUES ('S007', 'P002', 8, '2024-03-10', 'E001');
INSERT INTO sales VALUES ('S008', 'P004', 2, '2024-03-15', 'E007');
INSERT INTO sales VALUES ('S009', 'P007', 3, '2024-04-01', 'E003');
INSERT INTO sales VALUES ('S010', 'P008', 4, '2024-04-10', 'E001');
INSERT INTO sales VALUES ('S011', 'P001', 1, '2024-04-15', 'E007');
INSERT INTO sales VALUES ('S012', 'P005', 2, '2024-05-01', 'E003');
`

export async function initDb(): Promise<Database> {
  if (dbInstance) return dbInstance
  // @ts-ignore
  const initSqlJs = (await import('sql.js')).default
  const SQL = await initSqlJs({ locateFile: () => '/sql-wasm.wasm' })
  const db = new SQL.Database()
  db.run(CREATE_SQL)
  dbInstance = db
  return db
}

export type QueryResult =
  | { columns: string[]; rows: any[][] }
  | { error: string }

export function runQuery(db: Database, sql: string): QueryResult {
  try {
    const results = db.exec(sql)
    if (results.length === 0) {
      return { columns: [], rows: [] }
    }
    const { columns, values } = results[0]
    return { columns, rows: values }
  } catch (e: any) {
    return { error: e.message ?? String(e) }
  }
}

export interface ColumnInfo {
  name: string
  type: string
}

export const TABLE_SCHEMAS: Record<string, ColumnInfo[]> = {
  departments: [
    { name: 'dept_no',   type: 'INTEGER' },
    { name: 'dept_name', type: 'TEXT' },
    { name: 'location',  type: 'TEXT' },
  ],
  employees: [
    { name: 'emp_no',    type: 'TEXT' },
    { name: 'emp_name',  type: 'TEXT' },
    { name: 'dept_no',   type: 'INTEGER' },
    { name: 'salary',    type: 'INTEGER' },
    { name: 'hire_date', type: 'TEXT' },
  ],
  products: [
    { name: 'product_id',   type: 'TEXT' },
    { name: 'product_name', type: 'TEXT' },
    { name: 'category',     type: 'TEXT' },
    { name: 'price',        type: 'INTEGER' },
    { name: 'stock',        type: 'INTEGER' },
  ],
  sales: [
    { name: 'sale_id',    type: 'TEXT' },
    { name: 'product_id', type: 'TEXT' },
    { name: 'quantity',   type: 'INTEGER' },
    { name: 'sale_date',  type: 'TEXT' },
    { name: 'emp_no',     type: 'TEXT' },
  ],
}

export const TABLE_SAMPLE_DATA: Record<string, { columns: string[]; rows: any[][] }> = {
  departments: {
    columns: ['dept_no', 'dept_name', 'location'],
    rows: [
      [10, '営業部', '東京'],
      [20, '開発部', '大阪'],
      [30, '人事部', '東京'],
    ],
  },
  employees: {
    columns: ['emp_no', 'emp_name', 'dept_no', 'salary', 'hire_date'],
    rows: [
      ['E001', '田中 太郎', 10, 320000, '2018-04-01'],
      ['E002', '鈴木 花子', 20, 480000, '2015-07-01'],
      ['E003', '佐藤 一郎', 10, 290000, '2020-04-01'],
    ],
  },
  products: {
    columns: ['product_id', 'product_name', 'category', 'price', 'stock'],
    rows: [
      ['P001', 'ノートPC',       '電子機器', 150000, 20],
      ['P002', 'マウス',         '電子機器',   3000, 100],
      ['P003', 'オフィスチェア', '家具',      45000, 15],
    ],
  },
  sales: {
    columns: ['sale_id', 'product_id', 'quantity', 'sale_date', 'emp_no'],
    rows: [
      ['S001', 'P001', 2, '2024-01-15', 'E001'],
      ['S002', 'P002', 5, '2024-01-20', 'E003'],
      ['S003', 'P003', 1, '2024-02-01', 'E007'],
    ],
  },
}
