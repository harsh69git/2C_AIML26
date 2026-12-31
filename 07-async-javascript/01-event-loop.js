function runEventLoopOrderDemo() {
  const order = [];
  return new Promise((resolve) => {
    order.push('sync-start');
    setTimeout(() => {
      order.push('macrotask-timeout');
      resolve(order);
    }, 0);
    Promise.resolve().then(() => {
      order.push('microtask-promise');
    });
    queueMicrotask(() => {
      order.push('microtask-queue');
    });
    order.push('sync-end');
  });
}

if (require.main === module) {
  runEventLoopOrderDemo().then((order) => console.log('Execution order:', order));
}

module.exports = { runEventLoopOrderDemo };
