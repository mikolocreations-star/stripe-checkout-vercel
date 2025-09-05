# Stripe Checkout on Vercel

This is a simple starter for running Stripe Checkout with Vercel serverless functions.

## Setup

1. Push this repo to GitHub.
2. Import into Vercel.
3. Set environment variables:

- `STRIPE_SECRET_KEY`
- `PRICE_MONTHLY_EUR`
- `PRICE_YEARLY_EUR`
- `SUCCESS_URL`
- `CANCEL_URL`
- `ALLOWED_ORIGIN`
- `ALLOWED_ORIGIN_2`
- `STRIPE_WEBHOOK_SECRET`

4. Deploy.
5. Set up webhook in Stripe dashboard → endpoint: `/api/webhook`.

