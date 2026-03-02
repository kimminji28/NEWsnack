const snackServices = require("../services/snackServices");

const list = async (req, res) => {
  const [rows] = await snackServices.list();

  res.json(rows);
};

const detail = async (req, res) => {
  const { id } = req.params;
  const [rows] = await snackServices.detail(id);

  res.json(rows);
};

const create = async (req, res) => {
  const { sname, sprice, review } = req.body;
  const [rows] = await snackServices.create(sname, sprice, review);

  res.json(rows);
};

const update = async (req, res) => {
  const { sname, sprice, review, id } = req.params.id;
  const [rows] = await snackServices.update(sname, sprice, review, id);

  res.json(rows);
};

const remove = async (req, res) => {
  const { id } = req.params;
  const [rows] = await snackServices.remove(id);

  res.json(rows);
};

module.exports = { list, detail, create, update, remove };
