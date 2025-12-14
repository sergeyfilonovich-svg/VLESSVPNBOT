const keyboards = require('../keyboards');

module.exports = async (bot, chatId, data) => {
  if (data === 'subscription_monthly') {
    await bot.sendMessage(chatId,
      `📅 **Месячная подписка**
      
💰 Стоимость: 299₽
📆 Срок: 30 дней
🔄 Автопродление: Нет

После оплаты вы получите:
1. Инструкцию по установке
2. Уникальный ключ доступа
3. Список серверов

Выберите способ оплаты:`,
      keyboards.paymentMethods
    );
  }
  
  if (data === 'subscription_yearly') {
    await bot.sendMessage(chatId,
      `📅 **Годовая подписка**
      
💰 Стоимость: 2990₽
📆 Срок: 365 дней
🎁 Экономия: 598₽ (2 месяца в подарок!)
🔄 Автопродление: Нет

После оплаты вы получите:
1. Инструкцию по установке
2. Уникальный ключ доступа
3. Список серверов

Выберите способ оплаты:`,
      keyboards.paymentMethods
    );
  }
};