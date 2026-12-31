const { EventEmitter } = require('node:events');

class TaskRunner extends EventEmitter {
  async run(name, taskFn) {
    this.emit('start', { name, at: Date.now() });
    try {
      const result = await taskFn();
      this.emit('done', { name, result });
      return result;
    } catch (error) {
      this.emit('fail', { name, error });
      throw error;
    }
  }
}

module.exports = { TaskRunner };
