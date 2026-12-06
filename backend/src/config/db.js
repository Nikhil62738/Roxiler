import oracledb from 'oracledb';

oracledb.outFormat = oracledb.OUT_FORMAT_OBJECT;
let poolPromise;
export function getPool() {
  if (!poolPromise) poolPromise = oracledb.createPool({
    user: process.env.ORACLE_USER,
    password: process.env.ORACLE_PASSWORD,
    connectString: process.env.ORACLE_CONNECT_STRING || 'localhost:1521/XE',
    poolMin: 1, poolMax: 10, poolIncrement: 1
  });
  return poolPromise;
}

function normalizeRows(rows = []) {
  return rows.map((row) => Object.fromEntries(Object.entries(row).map(([key, value]) => [key.toLowerCase(), value])));
}
function bindSql(sql) { let index = 0; return sql.replace(/\?/g, () => `:${++index}`); }
async function executeOn(connection, sql, binds = [], options = {}) {
  const result = await connection.execute(bindSql(sql), binds, { autoCommit: true, ...options });
  result.rows = normalizeRows(result.rows);
  return [result.rows || [], result];
}
export default {
  execute: async (sql, binds = [], options = {}) => {
    const connection = await (await getPool()).getConnection();
    try { return await executeOn(connection, sql, binds, options); } finally { await connection.close(); }
  },
  query: async (sql, binds = []) => {
    const connection = await (await getPool()).getConnection();
    try { return await executeOn(connection, sql, binds); } finally { await connection.close(); }
  },
  getConnection: async () => {
    const connection = await (await getPool()).getConnection();
    return {
      execute: async (sql, binds = [], options = {}) => executeOn(connection, sql, binds, { autoCommit: false, ...options }),
      commit: () => connection.commit(), rollback: () => connection.rollback(),
      release: () => connection.close()
    };
  },
  closePool: async () => { if (poolPromise) { const pool = await poolPromise; await pool.close(10); poolPromise = undefined; } }
};
