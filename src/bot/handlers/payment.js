const keyboards = require('../keyboards');
const paymentService = require('../../payments/yookassa');
const VPNGenerator = require('../../vpn/generator');

module.exports = async (bot, chatId, data, query) => {
  const subscriptionType = data.split('_')[1]; // Extract subscription type from callback data

  let amount;
  let description;

  if (subscriptionType === 'monthly') {
    amount = 299;
    description = 'Оплата месячной подписки';
  } else if (subscriptionType === 'yearly') {
    amount = 2990;
    description = 'Оплата годовой подписки';
  }

  try {
    const payment = await paymentService.createPayment(amount, description, chatId, subscriptionType);
    await bot.sendMessage(chatId, `💳 Перейдите по ссылке для оплаты: ${payment.confirmation.confirmation_url}`);
  } catch (error) {
    console.error('Payment error:', error);
    await bot.sendMessage(chatId, '❌ Произошла ошибка при создании платежа. Попробуйте позже.');
  }
};