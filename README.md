## Getting Started

Follow these steps to set up and run the project on your local machine.

### 1. Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (LTS version recommended)
- npm (comes with Node.js)
- Git

### 2. Clone the Repository

Open your terminal and run:

```bash
git clone https://github.com/abhisheksingh555-ai/beast-fit-global.git
```

### 3. Navigate to the Project Directory

```bash
cd beast-fit-global
```

### 4. Install Dependencies

Install all project dependencies using:

```bash
npm ci
```

> **Note:** `npm ci` installs dependencies from the lockfile and ensures a consistent installation.

### 5. Start the Development Server

Run the following command:

```bash
npm run dev
```

### 6. Open the Application

Once the development server starts, open your browser and visit:

**http://localhost:3000**

You should now see the application running locally.

---

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs linting (if configured) |

### Troubleshooting

- **Installation issues:** Delete `node_modules` and run `npm ci` again.
- **Port 3000 already in use:** Stop the other process or use another available port.
- **Git clone issues:** Ensure Git is installed and you have internet access.

---

**Happy Coding!**

## Razorpay checkout configuration

The live checkout in this repository uses Razorpay Standard Web Checkout and the Razorpay Orders API. Configure server-side values in `.env.local` (see `.env.example`):

- `RAZORPAY_KEY_ID`: key ID for the selected Razorpay test or live mode.
- `RAZORPAY_KEY_SECRET`: matching server-only API secret. Never use a `NEXT_PUBLIC_` prefix.
- `RAZORPAY_WEBHOOK_SECRET`: webhook endpoint secret configured in the Razorpay Dashboard.
- `NEXT_PUBLIC_SITE_URL`: canonical public URL used by the application.

Register `https://<your-domain>/api/razorpay/webhook` in the Razorpay Dashboard and subscribe to `payment.authorized`, `payment.captured`, `payment.failed`, `order.paid`, `refund.processed`, and `refund.failed`. Use test keys and a test webhook secret in staging. The endpoint verifies the exact raw request body, requires Razorpay's event ID header, and checks payment/order or refund references against the Razorpay API before acknowledging. Return `2xx` only for verified, reconciled events; temporary gateway lookup failures return `503` so Razorpay can retry.

The current checkout creates INR orders only. Razorpay international card acceptance is an account feature that requires activation and approval; it is not enabled by this code. Settlement currency and FX treatment depend on the merchant product and agreement. Confirm eligible countries, currencies, methods, pricing, conversion and settlement terms with Razorpay for the merchant account before enabling an international flow.

This repository currently has no persistent database or authenticated customer account system. The webhook verifies the raw-body signature and checks current Razorpay state, but it cannot durably store/deduplicate event IDs, maintain an order ledger, or drive idempotent fulfillment. The browser reuses a stable checkout request ID as Razorpay's unique receipt so an ambiguous order-creation retry can recover the same gateway order; this is scoped to that browser and is not a cross-device order ledger. Before using this as a production order/fulfillment system, connect a transactional database with unique constraints for Razorpay order/payment/event IDs and a durable reconciliation worker. No membership activation or fulfillment currently occurs in the application.
