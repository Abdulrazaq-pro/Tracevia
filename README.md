# Tracevia — website

Marketing site for Tracevia (https://www.tracevia.shop): AI-assisted product traceability and quality investigations for manufacturers and distributors. Vite + React + JavaScript + Tailwind CSS v4 + Lucide.

## Run
```
npm install
npm run dev        # http://localhost:5173
npm run build      # client build + SSR prerender of /, /privacy, /terms, /app, 404 into dist/
npm run preview
```

## Environment
Copy `.env.example` to `.env`. `VITE_FORM_ENDPOINT` must be a URL that accepts POST JSON (Formspree, or your own API Gateway + Lambda + SES). Without it, forms validate and then show a "not configured" error with an email fallback — they never fake success.

## Routes
- `/` home (hero lineage graph, problem timeline, features, how it works, interactive demo with sample data, industries, AWS section, early access form, pricing, team, contact)
- `/privacy`, `/terms`
- `/app` application kit (logo, banner, LinkedIn profile, AWS Activate Q1–Q14 answers). Not linked from the site, `noindex`, disallowed in robots.txt.
- anything else → 404

## Content sources
- `src/data/site.js` — single business record (name, domain, founder, pricing)
- `src/data/linkedin.js`, `src/data/awsActivate.js` — LinkedIn kit and AWS Activate answers
- `src/data/demo.js` — fictional demo data

## Deploy
Vercel (`vercel.json`) or Netlify (`public/_redirects`), build command `npm run build`, output `dist`. Point `www.tracevia.shop` at the host and redirect the apex to `www`. Browser support: current Chrome, Edge, Firefox, Safari.

## AWS
No AWS services are deployed yet. The AWS section describes the proposed architecture: S3, Textract, Bedrock, DynamoDB, Lambda, API Gateway, Cognito, EventBridge, SES, CloudWatch.
