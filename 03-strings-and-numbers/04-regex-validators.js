const PATTERNS = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
  indianPhone: /^(?:\+91[-\s]?)?[6-9]\d{9}$/,
  url: /^https?:\/\/[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+(?:[:/?#][^\s]*)?$/,
  strongPassword: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^a-zA-Z0-9]).{8,}$/,
  hexColor: /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/,
};

const isEmail = (v) => PATTERNS.email.test(String(v).trim());
const isIndianPhone = (v) => PATTERNS.indianPhone.test(String(v).trim());
const isUrl = (v) => PATTERNS.url.test(String(v).trim());
const isStrongPassword = (v) => PATTERNS.strongPassword.test(String(v));
const isHexColor = (v) => PATTERNS.hexColor.test(String(v).trim());

if (require.main === module) {
  console.log(isEmail('test@domain.com'), isIndianPhone('+91 9876543210'), isStrongPassword('Abc@1234'));
}

module.exports = { PATTERNS, isEmail, isIndianPhone, isUrl, isStrongPassword, isHexColor };
