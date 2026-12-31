function escapeHtml(strings, ...values) {
  const escape = (v) =>
    String(v)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  return strings.reduce((out, str, i) => out + str + (i < values.length ? escape(values[i]) : ''), '');
}

function formatInvoice({ id, customer, items }) {
  const lines = items.map((it) => `- ${it.name}: ${it.qty} x ${it.price} = ${it.qty * it.price}`);
  const total = items.reduce((s, it) => s + it.qty * it.price, 0);
  return [`Invoice #${id}`, `Customer: ${customer}`, ...lines, `Total: ${total}`].join('\n');
}

function highlight(strings, ...values) {
  return strings.reduce((out, str, i) => out + str + (i < values.length ? `**${values[i]}**` : ''), '');
}

if (require.main === module) {
  console.log(escapeHtml`<p>${'<script>alert(1)</script>'}</p>`);
}

module.exports = { escapeHtml, formatInvoice, highlight };
