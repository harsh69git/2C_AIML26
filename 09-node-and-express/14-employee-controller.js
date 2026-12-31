const { paginateArray } = require('./13-pagination-helper');

function createEmployeeController(repo) {
  return {
    list(req, res) {
      const search = String(req.query?.q ?? '').trim().toLowerCase();
      let rows = repo.findAll();
      if (search) rows = rows.filter((e) => e.name.toLowerCase().includes(search));
      res.status(200).json(paginateArray(rows, req.query));
    },
    getById(req, res) {
      const emp = repo.findById(req.params.id);
      if (!emp) { res.status(404).json({ error: 'Employee not found' }); return; }
      res.status(200).json(emp);
    },
    create(req, res) {
      const created = repo.create(req.body);
      res.status(201).json(created);
    },
    update(req, res) {
      const updated = repo.update(req.params.id, req.body);
      if (!updated) { res.status(404).json({ error: 'Employee not found' }); return; }
      res.status(200).json(updated);
    },
    remove(req, res) {
      const deleted = repo.remove(req.params.id);
      if (!deleted) { res.status(404).json({ error: 'Employee not found' }); return; }
      res.status(204).end?.();
    },
  };
}

module.exports = { createEmployeeController };
