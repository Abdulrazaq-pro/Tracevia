// Single business record. Website, LinkedIn kit and AWS Activate answers all read from here.
export const site = {
  name: 'Tracevia',
  domain: 'tracevia.shop',
  url: 'https://www.tracevia.shop',
  email: 'ademola@tracevia.shop',
  founded: '2026',
  stage: 'Ideating/building initial product',
  tagline: 'Know where it came from. Know what comes next.',
  positioning:
    'Tracevia is AI-assisted traceability and quality software for manufacturers and distributors. It links suppliers, raw-material lots, production batches, inspections and shipments into one record, so quality teams can trace a defect to its source and find every affected shipment in minutes instead of days.',
  linkedin: 'https://www.linkedin.com/company/trac-evia',
  founder: {
    name: 'Muhideen Ademola',
    title: 'Founder',
    linkedin: 'https://www.linkedin.com/in/muhideen-ademola-991788247/',
    bio: 'Muhideen founded Tracevia to give manufacturers and distributors a practical way to trace products and run quality investigations without stitching together spreadsheets, paper certificates and email threads. He leads product, engineering and early customer conversations.',
  },
}

export const pricing = [
  { name: 'Starter', price: '₦10,000', for: 'Single-site producers getting batch records out of spreadsheets', items: ['Supplier and raw-material lot registry', 'Production batch records', 'Document uploads with AI field extraction', 'Forward and backward trace search'] },
  { name: 'Growth', price: '₦20,000', for: 'Growing production and QA teams', featured: true, items: ['Everything in Starter', 'AI inspection pattern analysis', 'Recall impact investigations', 'AI Quality Assistant with linked evidence', 'Scheduled quality checks and email alerts'] },
  { name: 'Enterprise', price: '₦40,000', for: 'Multi-facility manufacturers and distributors', items: ['Everything in Growth', 'Multiple facilities and warehouses', 'Role-based access per team', 'Guided data onboarding', 'Priority support from the founding team'] },
]
