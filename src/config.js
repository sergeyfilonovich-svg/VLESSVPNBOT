require('dotenv').config();

module.exports = {
  telegram: {
    token: process.env.TELEGRAM_BOT_TOKEN,
    adminId: process.env.TELEGRAM_ADMIN_ID,
  },
  payments: {
    yookassa: {
      shopId: process.env.YOOKASSA_SHOP_ID,
      secretKey: process.env.YOOKASSA_SECRET_KEY,
    },
  },
  server: {
    port: process.env.PORT || 3000,
    webhookUrl: process.env.WEBHOOK_URL,
  },
  vpn: {
    apiUrl: process.env.VPN_API_URL,
    apiKey: process.env.VPN_API_KEY,
  },
};