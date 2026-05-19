const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  try {
    const { tier, email, userId } = JSON.parse(event.body);

    const priceMap = {
      individual: process.env.STRIPE_PRICE_INDIVIDUAL,
      organization: process.env.STRIPE_PRICE_ORGANIZATION,
      health_system: process.env.STRIPE_PRICE_HEALTH_SYSTEM,
    };

    const priceId = priceMap[tier];
    if (!priceId) {
      return { statusCode: 400, body: JSON.stringify({ error: 'Invalid tier' }) };
    }

    const session = await stripe.checkout.sessions.create({
      mode: 'subscription',
      payment_method_types: ['card'],
      customer_email: email,
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${process.env.SITE_URL}/dashboard.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.SITE_URL}/index.html#pricing`,
      metadata: { supabase_user_id: userId, tier },
      subscription_data: {
        metadata: { supabase_user_id: userId, tier }
      }
    });

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: session.url }),
    };
  } catch (err) {
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: err.message }),
    };
  }
};
