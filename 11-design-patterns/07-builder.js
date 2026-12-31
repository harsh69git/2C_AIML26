class QueryBuilder {
  #table = '';
  #fields = ['*'];
  #conditions = [];
  #limitValue = null;

  from(table) { this.#table = table; return this; }
  select(...fields) { this.#fields = fields; return this; }
  where(clause) { this.#conditions.push(clause); return this; }
  limit(n) { this.#limitValue = n; return this; }

  build() {
    if (!this.#table) throw new Error('Table name is required');
    let sql = `SELECT ${this.#fields.join(', ')} FROM ${this.#table}`;
    if (this.#conditions.length) sql += ` WHERE ${this.#conditions.join(' AND ')}`;
    if (this.#limitValue !== null) sql += ` LIMIT ${this.#limitValue}`;
    return sql;
  }
}

module.exports = { QueryBuilder };
