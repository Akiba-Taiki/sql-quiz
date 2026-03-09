export interface PracticeQuestion {
  id: string
  level: 'easy' | 'medium' | 'hard'
  title: string
  questionText: string
  hint?: string
  tables: string[]
  modelAnswer: string
  expectedColumns: string[]
  explanation: string
}

export const practiceQuestions: PracticeQuestion[] = [
  // === Easy ===
  {
    id: 'P01',
    level: 'easy',
    title: '全列を取得する',
    questionText: 'employees テーブルのすべての列を取得せよ。',
    hint: 'SELECT * を使う',
    tables: ['employees'],
    modelAnswer: 'SELECT * FROM employees',
    expectedColumns: ['emp_no', 'emp_name', 'dept_no', 'salary', 'hire_date'],
    explanation: 'SELECT * はすべての列を返す基本構文です。',
  },
  {
    id: 'P02',
    level: 'easy',
    title: '特定の列だけを取得する',
    questionText: 'employees から emp_name と salary だけを取得せよ。',
    hint: 'SELECT に列名をカンマ区切りで指定する',
    tables: ['employees'],
    modelAnswer: 'SELECT emp_name, salary FROM employees',
    expectedColumns: ['emp_name', 'salary'],
    explanation: '取得したい列名をSELECT句にカンマ区切りで列挙します。',
  },
  {
    id: 'P03',
    level: 'easy',
    title: '条件で絞り込む（数値）',
    questionText: 'salary が 400000 以上の社員をすべての列で取得せよ。',
    hint: 'WHERE salary >= 400000',
    tables: ['employees'],
    modelAnswer: 'SELECT * FROM employees WHERE salary >= 400000',
    expectedColumns: ['emp_no', 'emp_name', 'dept_no', 'salary', 'hire_date'],
    explanation: 'WHERE句で条件を指定します。>=は「以上」を意味します。',
  },
  {
    id: 'P04',
    level: 'easy',
    title: '部署で絞り込む',
    questionText: 'dept_no が 10 の社員の emp_name と salary を取得せよ。',
    hint: 'WHERE dept_no = 10',
    tables: ['employees'],
    modelAnswer: 'SELECT emp_name, salary FROM employees WHERE dept_no = 10',
    expectedColumns: ['emp_name', 'salary'],
    explanation: 'WHERE句でdept_no = 10と指定することで営業部の社員だけに絞り込めます。',
  },
  {
    id: 'P05',
    level: 'easy',
    title: 'カテゴリで絞り込む',
    questionText: "products テーブルで category が '電子機器' の商品名と価格を取得せよ。",
    hint: "WHERE category = '電子機器'",
    tables: ['products'],
    modelAnswer: "SELECT product_name, price FROM products WHERE category = '電子機器'",
    expectedColumns: ['product_name', 'price'],
    explanation: '文字列はシングルクォートで囲みます。',
  },
  {
    id: 'P06',
    level: 'easy',
    title: '並び替え（降順）',
    questionText: 'employees を salary の降順で並べてすべての列を取得せよ。',
    hint: 'ORDER BY salary DESC',
    tables: ['employees'],
    modelAnswer: 'SELECT * FROM employees ORDER BY salary DESC',
    expectedColumns: ['emp_no', 'emp_name', 'dept_no', 'salary', 'hire_date'],
    explanation: 'ORDER BY 列名 DESC で降順（大きい順）に並びます。ASCは昇順です。',
  },
  {
    id: 'P07',
    level: 'easy',
    title: 'departments を全取得',
    questionText: 'departments テーブルのすべての行を取得せよ。',
    hint: 'SELECT * FROM departments',
    tables: ['departments'],
    modelAnswer: 'SELECT * FROM departments',
    expectedColumns: ['dept_no', 'dept_name', 'location'],
    explanation: 'テーブル全体を取得する最もシンプルなSELECTです。',
  },
  {
    id: 'P08',
    level: 'easy',
    title: '安い商品を絞り込む',
    questionText: 'products で price が 10000 以下の商品をすべての列で取得せよ。',
    hint: 'WHERE price <= 10000',
    tables: ['products'],
    modelAnswer: 'SELECT * FROM products WHERE price <= 10000',
    expectedColumns: ['product_id', 'product_name', 'category', 'price', 'stock'],
    explanation: '<=は「以下」を意味します。',
  },

  // === Medium ===
  {
    id: 'P09',
    level: 'medium',
    title: '部署ごとの平均給与',
    questionText: '各部署（dept_no）ごとの平均給与を avg_salary という列名で取得せよ。',
    hint: 'GROUP BY と AVG() を使う',
    tables: ['employees'],
    modelAnswer: 'SELECT dept_no, AVG(salary) AS avg_salary FROM employees GROUP BY dept_no',
    expectedColumns: ['dept_no', 'avg_salary'],
    explanation: 'GROUP BY で部署ごとにグループ化し、AVG()で平均を計算します。AS で列名を変更できます。',
  },
  {
    id: 'P10',
    level: 'medium',
    title: 'BETWEEN で範囲指定',
    questionText: 'employees から salary が 300000 以上 450000 以下の社員をすべての列で取得せよ（BETWEEN を使うこと）。',
    hint: 'WHERE salary BETWEEN 300000 AND 450000',
    tables: ['employees'],
    modelAnswer: 'SELECT * FROM employees WHERE salary BETWEEN 300000 AND 450000',
    expectedColumns: ['emp_no', 'emp_name', 'dept_no', 'salary', 'hire_date'],
    explanation: 'BETWEEN A AND B は A以上B以下の範囲を表します（両端含む）。',
  },
  {
    id: 'P11',
    level: 'medium',
    title: 'IN で複数値指定',
    questionText: 'dept_no が 10 か 20 の社員をすべての列で取得せよ（IN を使うこと）。',
    hint: 'WHERE dept_no IN (10, 20)',
    tables: ['employees'],
    modelAnswer: 'SELECT * FROM employees WHERE dept_no IN (10, 20)',
    expectedColumns: ['emp_no', 'emp_name', 'dept_no', 'salary', 'hire_date'],
    explanation: 'IN (値1, 値2, ...) で複数の値のいずれかに一致する行を取得できます。',
  },
  {
    id: 'P12',
    level: 'medium',
    title: 'LIKE であいまい検索',
    questionText: "emp_name に「田」を含む社員をすべての列で取得せよ（LIKE を使うこと）。",
    hint: "WHERE emp_name LIKE '%田%'",
    tables: ['employees'],
    modelAnswer: "SELECT * FROM employees WHERE emp_name LIKE '%田%'",
    expectedColumns: ['emp_no', 'emp_name', 'dept_no', 'salary', 'hire_date'],
    explanation: "LIKE '%文字%' で「その文字を含む」という部分一致検索ができます。",
  },
  {
    id: 'P13',
    level: 'medium',
    title: 'NULL の検索',
    questionText: 'dept_no が NULL の社員をすべての列で取得せよ。',
    hint: 'IS NULL を使う（= NULL は使えない）',
    tables: ['employees'],
    modelAnswer: 'SELECT * FROM employees WHERE dept_no IS NULL',
    expectedColumns: ['emp_no', 'emp_name', 'dept_no', 'salary', 'hire_date'],
    explanation: 'NULLの比較には = ではなく IS NULL を使います。= NULL は常にFALSEになります。',
  },
  {
    id: 'P14',
    level: 'medium',
    title: 'INNER JOIN で結合',
    questionText: 'employees と departments を INNER JOIN して社員名（emp_name）と部署名（dept_name）を取得せよ。',
    hint: 'ON employees.dept_no = departments.dept_no',
    tables: ['employees', 'departments'],
    modelAnswer: 'SELECT emp_name, dept_name FROM employees INNER JOIN departments ON employees.dept_no = departments.dept_no',
    expectedColumns: ['emp_name', 'dept_name'],
    explanation: 'INNER JOINは両テーブルに一致する行だけを結合します。NULLの社員は除外されます。',
  },
  {
    id: 'P15',
    level: 'medium',
    title: 'カテゴリごとの商品数',
    questionText: '各カテゴリ（category）ごとの商品数を count という列名で取得せよ。',
    hint: 'GROUP BY と COUNT(*) を使う',
    tables: ['products'],
    modelAnswer: 'SELECT category, COUNT(*) AS count FROM products GROUP BY category',
    expectedColumns: ['category', 'count'],
    explanation: 'COUNT(*) で行数を数えます。GROUP BY でカテゴリごとに集計します。',
  },
  {
    id: 'P16',
    level: 'medium',
    title: '平均より高い給与',
    questionText: '平均給与より高い給与の社員をすべての列で取得せよ（サブクエリを使うこと）。',
    hint: 'WHERE salary > (SELECT AVG(salary) FROM employees)',
    tables: ['employees'],
    modelAnswer: 'SELECT * FROM employees WHERE salary > (SELECT AVG(salary) FROM employees)',
    expectedColumns: ['emp_no', 'emp_name', 'dept_no', 'salary', 'hire_date'],
    explanation: 'サブクエリ（副問合せ）は()の中にSELECT文を書きます。まず平均を計算してからその値と比較します。',
  },

  // === Hard ===
  {
    id: 'P17',
    level: 'hard',
    title: '3テーブル結合と集計',
    questionText: '各社員の売上合計金額（products.price × sales.quantity の合計）を emp_name と total_amount として取得し、合計金額の降順で並べよ（employees・sales・products の3テーブルを結合すること）。',
    hint: 'SUM(products.price * sales.quantity) でAS total_amount、ORDER BY total_amount DESC',
    tables: ['employees', 'sales', 'products'],
    modelAnswer: `SELECT e.emp_name, SUM(p.price * s.quantity) AS total_amount
FROM employees e
INNER JOIN sales s ON e.emp_no = s.emp_no
INNER JOIN products p ON s.product_id = p.product_id
GROUP BY e.emp_no, e.emp_name
ORDER BY total_amount DESC`,
    expectedColumns: ['emp_name', 'total_amount'],
    explanation: '3つのテーブルを順番にJOINします。GROUP BYで社員ごとにまとめ、SUM()で合計金額を計算します。',
  },
  {
    id: 'P18',
    level: 'hard',
    title: 'LEFT OUTER JOIN',
    questionText: 'employees と departments を LEFT OUTER JOIN して、部署未配属（dept_no が NULL）の社員も含めて emp_name と dept_name を取得せよ。',
    hint: 'LEFT OUTER JOIN または LEFT JOIN を使う',
    tables: ['employees', 'departments'],
    modelAnswer: 'SELECT emp_name, dept_name FROM employees LEFT OUTER JOIN departments ON employees.dept_no = departments.dept_no',
    expectedColumns: ['emp_name', 'dept_name'],
    explanation: 'LEFT OUTER JOIN は左テーブル（employees）の全行を返します。結合先がなければNULLになります。',
  },
  {
    id: 'P19',
    level: 'hard',
    title: 'HAVING で集計後に絞り込む',
    questionText: '売上件数が3件以上の社員の emp_no と件数（sale_count）を取得せよ（GROUP BY + HAVING を使うこと）。',
    hint: 'HAVING COUNT(*) >= 3',
    tables: ['sales'],
    modelAnswer: 'SELECT emp_no, COUNT(*) AS sale_count FROM sales GROUP BY emp_no HAVING COUNT(*) >= 3',
    expectedColumns: ['emp_no', 'sale_count'],
    explanation: 'HAVINGはGROUP BY後の集計結果に対する絞り込みです。WHEREは集計前、HAVINGは集計後に使います。',
  },
  {
    id: 'P20',
    level: 'hard',
    title: '各部署の最高給与社員',
    questionText: '各部署の最高給与を持つ社員の emp_name と salary と dept_no を取得せよ（サブクエリを使うこと）。',
    hint: 'WHERE (dept_no, salary) IN (SELECT dept_no, MAX(salary) FROM employees GROUP BY dept_no)',
    tables: ['employees'],
    modelAnswer: `SELECT emp_name, salary, dept_no
FROM employees
WHERE (dept_no, salary) IN (
  SELECT dept_no, MAX(salary)
  FROM employees
  WHERE dept_no IS NOT NULL
  GROUP BY dept_no
)`,
    expectedColumns: ['emp_name', 'salary', 'dept_no'],
    explanation: 'サブクエリで各部署の最高給与を取得し、それに一致する社員を絞り込みます。',
  },
]
