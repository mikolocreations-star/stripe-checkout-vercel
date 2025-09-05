import Stripe from 'stripe';
import { buffer } from 'micro';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).send('Method not allowed');
  }

  const buf = await buffer(req);
  const sig = req.headers['stripe-signature'];

  try {
    const event = stripe.webhooks.constructEvent(
      buf,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );

    switch (event.type) {
      case 'checkout.session.completed':
        console.log('Checkout session completed:', event.data.object.id);
        break;
      case 'invoice.payment_succeeded':
        console.log('Invoice paid:', event.data.object.id);
        break;
      case 'invoice.payment_failed':
        console.log('Invoice failed:', event.data.object.id);
        break;
      case 'customer.subscription.deleted':
        console.log('Subscription deleted:', event.data.object.id);
        break;
      default:
        console.log('Unhandled event:', event.type);
    }

    res.status(200).json({ received: true });
  } catch (err) {
    res.status(400).send(`Webhook Error: ${err.message}`);
  }
}
