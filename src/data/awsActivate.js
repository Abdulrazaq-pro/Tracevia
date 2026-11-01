// AWS Activate application answers, derived from src/data/site.js. "assumed" marks anything to confirm before submitting.
export const businessDetails = [
  ['Company name and website', 'Tracevia — https://www.tracevia.site'],
  ['One-sentence description', 'Tracevia is AI-assisted SaaS that helps manufacturers and distributors trace products from supplier lot to shipment and investigate quality issues faster.'],
  ['Customers', 'Businesses — food & beverage, pharmaceutical distribution, consumer goods, agro-processing, industrial components, wholesale distribution'],
  ['Product stage', 'Idea / building'],
  ['Launch date', 'March 1, 2027 (assumed)'],
  ['How customers use it', 'Web browser'],
  ['Uses AI/ML?', 'Used to improve the product (document extraction, inspection analysis, Q&A assistant)'],
  ['Funding', 'None (assumed)'],
  ['Valuation', 'None'],
  ['Tech stack / AWS planned', 'React (Vite) web app; proposed AWS: Bedrock, Textract, S3, DynamoDB, Lambda, API Gateway, Cognito, EventBridge, SES, CloudWatch'],
  ['Share of infra spend on AWS', 'Mostly AWS (assumed)'],
  ['Annual marketing spend', 'Under $250,000 (bootstrapped)'],
  ['Team size and country', '2-10 (verify), Nigeria (assumed from naira pricing)'],
  ['Goals 6-12 months', 'Ship the MVP (batch registry, documents, trace search, AI summaries), run pilots with first manufacturers, validate ₦10k/₦20k/₦40k pricing'],
]

export const q9 =
  'Tracevia is a web platform that helps manufacturers and distributors trace products from supplier lot to shipment and investigate quality issues faster. Being built with React on AWS Lambda, Amazon DynamoDB, Amazon Textract and Amazon Bedrock.'

export const answers = [
  { q: 'Q1. Top 3 ways AWS can help you', a: ['Launching products faster', 'Building scalable architecture', 'Reducing burn rate'], why: 'Pre-launch MVP: ship faster on managed services, a serverless base that scales, and credits to extend runway.' },
  {
    q: 'Q2. AWS services to learn more about',
    a: ['Amazon Bedrock', 'Amazon Textract', 'Amazon S3', 'Amazon DynamoDB', 'AWS Lambda', 'Amazon API Gateway', 'Amazon Cognito', 'Amazon Simple Email Service', 'Amazon SNS', 'Amazon SQS', 'AWS Step Functions', 'Amazon Cloudwatch', 'AWS Identity & Access', 'Amazon Athena', 'AWS Amplify', 'AWS Route 53', 'AWS Certificate Manager', 'AWS CloudFormation', 'AWS Budgets', 'AWS Cost Explorer'],
    why: '20 services matching the proposed serverless document + AI architecture, analytics on trace data, and cost control.',
  },
  { q: 'Q3. AWS tech topics to follow', a: ['AI & machine learning', 'Serverless', 'Security', 'AWS cost management', 'Big data/Analytics'], why: 'AI extraction and assistant on serverless, sensitive supplier/quality records, tight budget, and analysis of linked trace data.' },
  { q: 'Q4. Type of customers you primarily serve', a: ['Supply Chain / Logistics Tech', 'Manufacturing', 'Compliance', 'SaaS', 'Artificial Intelligence (AI)'], why: 'Most specific: supply-chain traceability; customer industry: Manufacturing; quality/recall: Compliance; delivery: SaaS; AI is part of the product.' },
  { q: 'Q5. Primary target customers', a: ['Businesses'], why: 'Paying users are manufacturers and distributors.' },
  { q: 'Q6. Current product stage', a: ['Ideating/building initial product'], why: 'MVP is in development; the public demo uses sample data.' },
  { q: 'Q7. How customers interact with the product', a: ['Web browser'], why: 'Web app only; no mobile app or public API is being built yet.' },
  { q: 'Q8. Does your product use AI/ML?', a: ["Yes, we're using AI/ML to improve our products"], why: 'Core product is a traceability record; AI extracts document fields, finds defect patterns and answers questions.' },
  { q: 'Q9. What are you building?', a: [q9], why: 'Plain description in the required structure, honest about build status.', count: true },
  { q: 'Q10. Planned product launch date', a: ['March 1, 2027'], why: 'No launch date supplied — realistic date ~4 months out.', assumed: true },
  { q: 'Q11. Most recent funding round', a: ['No Funding (leave month/year blank)'], why: 'No funding was mentioned.', assumed: true },
  { q: 'Q12. Latest valuation', a: ['No Valuation'], why: 'No priced round.' },
  { q: 'Q13. Percentage of spend on AWS', a: ['75 - 99%'], why: 'Planned architecture is AWS-first; domain/email may sit elsewhere.', assumed: true },
  { q: 'Q14. Annual marketing spend', a: ['< $250,000'], why: 'Bootstrapped, pre-launch.' },
]

export const assumed = [
  'Launch date: March 1, 2027.',
  'Funding: none raised.',
  'Country / HQ: Nigeria (inferred from naira pricing) — add your city on LinkedIn.',
  'Pricing period: monthly (₦10,000 / ₦20,000 / ₦40,000). The brief listed $59/$179 — the site uses your confirmed naira prices.',
  'Team size 2-10 and founder title "Founder".',
  'AWS spend share 75 - 99%.',
  'No AWS services are deployed yet — all AWS copy describes proposed architecture.',
]

export const longDescription = `Tracevia is an early-stage B2B SaaS company building AI-assisted product traceability and quality software for manufacturers and distributors.

The platform links supplier records, raw-material lots, production batches, quality inspection documents and shipment histories into one connected record. Quality teams can trace any lot backward to its supplier or forward to every affected shipment, extract key fields from certificates and inspection reports, spot recurring defect patterns, and scope recall investigations.

Our proposed AWS architecture uses Amazon Bedrock for inspection analysis and a natural-language quality assistant, Amazon Textract for document extraction, Amazon S3 for document storage, Amazon DynamoDB for batch, supplier and shipment records, AWS Lambda and Amazon API Gateway for backend services, Amazon Cognito for authentication, Amazon EventBridge for scheduled quality checks, Amazon SES for notifications and Amazon CloudWatch for monitoring.

Target customers are food and beverage manufacturers, agro-processors, pharmaceutical distributors, consumer goods manufacturers, industrial component producers and wholesale distributors. The product is in development, with an interactive demo using sample data at tracevia.site.`
