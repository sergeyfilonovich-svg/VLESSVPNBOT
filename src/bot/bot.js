const TelegramBot = require('node-telegram-bot-api');
const config = require('../config');

class VPNBot {
  constructor() {
    this.bot = new TelegramBot(config.telegram.token, {
      polling: process.env.NODE_ENV !== 'production',
    });
    
    this.initHandlers();
  }

  initHandlers() {
    this.bot.onText(/\/start/, require('./handlers/start'));
    this.bot.onText(/\/help/, require('./handlers/support'));
    
    this.bot.on('callback_query', this.handleCallbackQuery.bind(this));
    this.bot.on('message', this.handleMessage.bind(this));
  }

  async handleCallbackQuery(query) {
    const chatId = query.message.chat.id;
    const data = query.data;
    
    try {
      if (data.startsWith('subscription_')) {
        const handler = require('./handlers/subscription');
        await handler(this.bot, chatId, data);
      }
      
      if (data.startsWith('payment_')) {
        const handler = require('./handlers/payment');
        await handler(this.bot, chatId, data, query);
      }
      
      this.bot.answerCallbackQuery(query.id);
    } catch (error) {
      console.error('Callback error:', error);
      this.bot.sendMessage(chatId, '❌ Произошла ошибка. Попробуйте позже.');
    }
  }

  async handleMessage(msg) {
    // Обработка текстовых сообщений
  }

  setWebhook() {
    if (config.server.webhookUrl) {
      this.bot.setWebHook(`${config.server.webhookUrl}/bot${config.telegram.token}`);
    }
  }
}

module.exports = VPNBot;