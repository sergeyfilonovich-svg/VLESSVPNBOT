const keyboards = require('../keyboards');

module.exports = async (bot, msg) => {
  const chatId = msg.chat.id;

  await bot.sendMessage(chatId, 
    `🛠️ **Поддержка**

Если у вас возникли вопросы или проблемы, пожалуйста, свяжитесь с нами:

📧 Email: support@vpnservice.com
📞 Телефон: +7 (123) 456-78-90

Мы всегда готовы помочь вам!`,
    keyboards.mainMenu
  );
};