This is an example of how to integrate PostHog into a Next.js app. Trying out the posthog experiments.

## Getting Started

First, create a new `.env.local` file in the root of the project and add the following:

```
NEXT_PUBLIC_POSTHOG_KEY=<YOUR_POSTHOG_KEY>
NEXT_PUBLIC_POSTHOG_HOST=<YOUR_POSTHOG_HOST>
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
