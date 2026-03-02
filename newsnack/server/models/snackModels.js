const pool = require("../config/db");

async function list() {
  const sql = `select * from snackproject`;

  return pool.query(sql);
}

async function detail(id) {
  const sql = `select sno, sname, sprice, review
               from snackproject
               where sno = ?`;

  return pool.query(sql, [id]);
}

async function create(sname, sprice, review) {
  const sql = `insert into snackproject (sname, sprice, review)
               values (?, ?, ?)`;

  return pool.query(sql, [sname, sprice, review]);
}

async function update(sname, sprice, review, sno) {
  const sql = `update snackproject
               set sname = ?, sprice = ?, review = ?
               where sno = ?`;

  return pool.query(sql, [sname, sprice, review, sno]);
}

async function remove(id) {
  const sql = `delete from snackproject where sno = ?`;

  return pool.query(sql, [id]);
}

module.exports = { list, detail, create, update, remove };
