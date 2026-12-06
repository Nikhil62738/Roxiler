import oracledb from 'oracledb';import db from '../config/db.js';
export async function findByEmail(email) { const [rows] = await db.execute('SELECT user_id id,name,email,password_hash password,address,role,created_at,updated_at FROM users WHERE email=? FETCH FIRST 1 ROWS ONLY', [email]); return rows[0]; }
export async function findById(id) { const [rows] = await db.execute('SELECT user_id id,name,email,address,role,created_at,updated_at FROM users WHERE user_id=? FETCH FIRST 1 ROWS ONLY', [id]); return rows[0]; }
export async function createUser({ name,email,password,address,role='USER' }, conn=db) { const [,r] = await conn.execute('INSERT INTO users (name,email,password_hash,address,role) VALUES (?,?,?,?,?) RETURNING user_id INTO :6', [name,email,password,address,role,{dir:oracledb.BIND_OUT,type:oracledb.NUMBER}]); return Number(r.outBinds[0][0]); }
export async function passwordHash(id) { const [rows] = await db.execute('SELECT password_hash password FROM users WHERE user_id=?', [id]); return rows[0]?.password; }
export async function setPassword(id, hash) { await db.execute('UPDATE users SET password_hash=?,updated_at=CURRENT_TIMESTAMP WHERE user_id=?', [hash,id]); }
export async function updateProfile(id,{name,email,address}) { await db.execute('UPDATE users SET name=?,email=?,address=?,updated_at=CURRENT_TIMESTAMP WHERE user_id=?',[name,email,address||null,id]);return findById(id); }
export async function storeOwnerSummary(id) { const [rows] = await db.execute('SELECT s.store_id,s.name store_name,COALESCE(ROUND(AVG(r.rating),2),0) average_rating,COUNT(r.rating_id) rating_count FROM stores s LEFT JOIN ratings r ON r.store_id=s.store_id WHERE s.owner_id=? GROUP BY s.store_id,s.name', [id]); return rows; }
export async function listUsers({ page,limit,offset,search,role,sortBy,direction }) {
 const allowed={id:'u.user_id',name:'u.name',email:'u.email',address:'u.address',role:'u.role',created_at:'u.created_at'}; const order=allowed[sortBy]||'u.created_at'; const dir=direction==='asc'?'ASC':'DESC';
 const where=[]; const args=[]; if(search){where.push('(u.name LIKE ? OR u.email LIKE ? OR u.address LIKE ?)'); args.push(`%${search}%`,`%${search}%`,`%${search}%`);} if(role){where.push('u.role=?');args.push(role);}
 const clause=where.length?`WHERE ${where.join(' AND ')}`:''; const [rows]=await db.execute(`SELECT u.user_id id,u.name,u.email,u.address,u.role,u.created_at, (SELECT COUNT(*) FROM ratings r WHERE r.user_id=u.user_id) AS ratings_count FROM users u ${clause} ORDER BY ${order} ${dir} OFFSET ? ROWS FETCH NEXT ? ROWS ONLY`,[...args,offset,limit]);
 const [[{total}]]=await db.execute(`SELECT COUNT(*) total FROM users u ${clause}`,args); return {rows,total};
}

