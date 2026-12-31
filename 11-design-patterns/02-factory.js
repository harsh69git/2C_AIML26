function createNotification(channel, recipient, message) {
  switch (channel) {
    case 'email':
      return { channel: 'email', to: recipient, subject: 'Notification', body: message };
    case 'sms':
      return { channel: 'sms', phone: recipient, text: message.slice(0, 160) };
    case 'push':
      return { channel: 'push', deviceId: recipient, payload: { message } };
    default:
      throw new Error(`Unknown notification channel: ${channel}`);
  }
}

module.exports = { createNotification };
