module.exports = {
  // Главное меню
  mainMenu: {
    reply_markup: {
      keyboard: [
        ['💰 Купить подписку', '📋 Мои подписки'],
        ['🛠️ Помощь', '📞 Поддержка']
      ],
      resize_keyboard: true
    }
  },

  // Выбор типа подписки
  subscriptionType: {
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: '📅 Месячная - 299₽',
            callback_data: 'subscription_monthly'
          }
        ],
        [
          {
            text: '📅 Годовая - 2990₽ (экономия 598₽)',
            callback_data: 'subscription_yearly'
          }
        ],
        [
          {
            text: '🔙 Назад',
            callback_data: 'menu_main'
          }
        ]
      ]
    }
  },

  // Методы оплаты
  paymentMethods: {
    reply_markup: {
      inline_keyboard: [
        [
          {
            text: '💳 Банковская карта',
            callback_data: 'payment_card'
          }
        ],
        [
          {
            text: '🔙 Назад к выбору подписки',
            callback_data: 'subscription_back'
          }
        ]
      ]
    }
  }
};