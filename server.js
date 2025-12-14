const express = require('express');
const bodyParser = require('body-parser');
const VPNBot = require('./src/bot/bot');
const config = require('./src/config');

const app = express();
const bot = new VPNBot();

app.use(bodyParser.json());

// Вебхук для Telegram
app.post(`/bot${config.telegram.token}`, (req, res) => {
  bot.bot.processUpdate(req.body);
  res.sendStatus(200);
});

// Вебхук для платежей
app.post('/payment/webhook', async (req, res) => {
  const payment = req.body.object;
  
  if (payment.status === 'succeeded') {
    const chatId = payment.metadata.chatId;
    const subscriptionType = payment.metadata.subscriptionType;
    
    // Отправка доступа пользователю
    await sendVPNAccess(chatId, subscriptionType);
  }
  
  res.sendStatus(200);
});

app.listen(config.server.port, () => {
  console.log(`Server running on port ${config.server.port}`);
  if (config.server.webhookUrl) {
    bot.setWebhook();
  }
});