const keyboards = require('../keyboards');

module.exports = async (bot, msg) => {
  const chatId = msg.chat.id;
  
  await bot.sendMessage(chatId, 
    `👋 Добро пожаловать в VPN сервис!

🚀 Преимущества нашего VPN:
• 🔐 Полная анонимность
• 🌍 Серверы в 50+ странах
• ⚡ Высокая скорость
• 📱 Поддержка всех устройств

Выберите действие:`,
    keyboards.mainMenu
  );
};