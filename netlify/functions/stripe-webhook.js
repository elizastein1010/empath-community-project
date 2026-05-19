const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const { createClient } = require('@supabase/supabase-js');

const supabaseAdmin = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

exports.handler = async (event) => {
  const sig = event.headers['stripe-signature'];
  let stripeEvent;

  try {
    stripeEvent = stripe.webhooks.constructEvent(
      event.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    return { statusCode: 400, body: `Webhook Error: ${err.message}` };
  }

  switch (stripeEvent.type) {
    case 'checkout.session.completed': {
      const session = stripeEvent.data.object;
      const userId = session.metadata.supabase_user_id;
      const tier = session.metadata.tier;

      if (userId) {
        await supabaseAdmin.from('profiles').update({
          subscription_status: 'active',
          membership_tier: tier,
          stripe_customer_id: session.customer,
          updated_at: new Date().toISOString()
        }).eq('id', userId);
      }
      break;
    }

    case 'customer.subscription.deleted': {
      const subscription = stripeEvent.data.object;
      const userId = subscription.metadata.supabase_user_id;

      if (userId) {
        await supabaseAdmin.from('profiles').update({
          subscription_status: 'canceled',
          updated_at: new Date().toISOString()
        }).eq('id', userId);
      }
      break;
    }

    case 'invoice.payment_failed': {
      const invoice = stripeEvent.data.object;
      const customerId = invoice.customer;

      if (customerId) {
        await supabaseAdmin.from('profiles').update({
          subscription_status: 'past_due',
          updated_at: new Date().toISOString()
        }).eq('stripe_customer_id', customerId);
      }
      break;
    }
  }

  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ received: true })
  };
};
