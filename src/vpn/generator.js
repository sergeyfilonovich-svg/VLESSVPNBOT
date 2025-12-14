class VPNGenerator {
  generateConfig(userId, subscriptionType) {
    const accessKey = this.generateAccessKey(userId);
    const configTemplate = this.getConfigTemplate(subscriptionType);
    
    return {
      accessKey: accessKey,
      config: configTemplate.replace('{ACCESS_KEY}', accessKey),
      expiryDate: this.calculateExpiryDate(subscriptionType)
    };
  }

  generateAccessKey(userId) {
    return `VPN-${userId}-${crypto.randomBytes(8).toString('hex')}`.toUpperCase();
  }

  calculateExpiryDate(subscriptionType) {
    const now = new Date();
    
    if (subscriptionType === 'monthly') {
      now.setMonth(now.getMonth() + 1);
    } else if (subscriptionType === 'yearly') {
      now.setFullYear(now.getFullYear() + 1);
    }
    
    return now;
  }

  getConfigTemplate(subscriptionType) {
    return `[Interface]
PrivateKey = {ACCESS_KEY}
Address = 10.8.0.2/24
DNS = 8.8.8.8

[Peer]
PublicKey = server_public_key
Endpoint = vpn.example.com:51820
AllowedIPs = 0.0.0.0/0`;
  }
}

module.exports = new VPNGenerator();