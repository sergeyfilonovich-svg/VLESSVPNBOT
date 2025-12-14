const { YooCheckout } = require('@a2seven/yoo-checkout');
const config = require('../config');

class PaymentService {
  constructor() {
    this.checkout = new YooCheckout({
      shopId: config.payments.yookassa.shopId,
      secretKey: config.payments.yookassa.secretKey,
    });
  }

  async createPayment(amount, description, chatId, subscriptionType) {
    const payment = await this.checkout.createPayment({
      amount: {
        value: amount.toFixed(2),
        currency: 'RUB'
      },
      payment_method_data: {
        type: 'bank_card'
      },
      confirmation: {
        type: 'redirect',
        return_url: `${config.server.webhookUrl}/payment/success`
      },
      description: description,
      metadata: {
        chatId: chatId,
        subscriptionType: subscriptionType
      }
    });
    
    return payment;
  }

  async checkPaymentStatus(paymentId) {
    const payment = await this.checkout.getPayment(paymentId);
    return payment.status;
  }
}

module.exports = new PaymentService();