const snackModels = require("../models/snackModels");

async function list() {
  return snackModels.list();
}

async function detail(id) {
  return snackModels.detail(id);
}

async function create(sname, sprice, review) {
  return snackModels.create(sname, sprice, review);
}

async function update(sname, sprice, review) {
  return snackModels.update(sname, sprice, review);
}

async function remove(id) {
  return snackModels.remove(id);
}

module.exports = { list, detail, create, update, remove };
