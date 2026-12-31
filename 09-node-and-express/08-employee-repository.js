class EmployeeRepository {
  #items = [];
  #nextId = 1;

  constructor(seed = []) {
    for (const emp of seed) {
      this.create(emp);
    }
  }

  findAll() {
    return this.#items.map((e) => ({ ...e }));
  }

  findById(id) {
    const emp = this.#items.find((e) => e.id === Number(id));
    return emp ? { ...emp } : null;
  }

  create({ name, salary, department = 'General' }) {
    const record = { id: this.#nextId++, name, salary: Number(salary), department };
    this.#items.push(record);
    return { ...record };
  }

  update(id, patch) {
    const emp = this.#items.find((e) => e.id === Number(id));
    if (!emp) return null;
    if (patch.name !== undefined) emp.name = patch.name;
    if (patch.salary !== undefined) emp.salary = Number(patch.salary);
    if (patch.department !== undefined) emp.department = patch.department;
    return { ...emp };
  }

  remove(id) {
    const idx = this.#items.findIndex((e) => e.id === Number(id));
    if (idx === -1) return false;
    this.#items.splice(idx, 1);
    return true;
  }
}

module.exports = { EmployeeRepository };
