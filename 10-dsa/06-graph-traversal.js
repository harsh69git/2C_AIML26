class Graph {
  constructor() {
    this.adj = new Map();
  }

  addVertex(v) {
    if (!this.adj.has(v)) this.adj.set(v, []);
  }

  addEdge(a, b, directed = false) {
    this.addVertex(a);
    this.addVertex(b);
    this.adj.get(a).push(b);
    if (!directed) this.adj.get(b).push(a);
  }

  bfs(start) {
    const visited = new Set([start]);
    const queue = [start];
    const order = [];
    while (queue.length > 0) {
      const node = queue.shift();
      order.push(node);
      for (const next of this.adj.get(node) ?? []) {
        if (!visited.has(next)) { visited.add(next); queue.push(next); }
      }
    }
    return order;
  }

  dfs(start, visited = new Set(), order = []) {
    visited.add(start);
    order.push(start);
    for (const next of this.adj.get(start) ?? []) {
      if (!visited.has(next)) this.dfs(next, visited, order);
    }
    return order;
  }
}

module.exports = { Graph };
