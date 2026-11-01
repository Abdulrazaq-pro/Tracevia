import Legal from './Legal.jsx'
import { site } from '../data/site.js'

export default function Privacy() {
  return (
    <Legal title="Privacy Policy" updated="1 November 2026">
      <p>This policy explains how Tracevia ("we", "us") handles personal information collected through {site.domain} and, once available, the Tracevia application.</p>
      <h2>What we collect</h2>
      <ul>
        <li>Information you submit through our early-access and contact forms: name, business email, company, company size, use case and message.</li>
        <li>Emails you send to us.</li>
        <li>Basic technical data your browser sends when loading the site (such as IP address and browser type), processed by our hosting provider to serve and secure the site.</li>
      </ul>
      <p>The interactive demo on this site runs in your browser using fictional sample data. Nothing you do in the demo is sent to us.</p>
      <h2>How we use it</h2>
      <ul><li>To respond to your enquiry and manage early-access requests.</li><li>To send updates about Tracevia you have asked for.</li><li>To keep the site secure and working.</li></ul>
      <p>We do not sell personal information.</p>
      <h2>Customer data in the application</h2>
      <p>When the Tracevia application launches, customers will upload business records such as supplier documents, batch records and inspection results. Customers control that data; we process it only to provide the service under our agreement with them. Details will be set out in customer terms before launch.</p>
      <h2>Third parties</h2>
      <p>We use service providers to host this site, deliver email and receive form submissions. The Tracevia application is designed to run on Amazon Web Services. These providers process data on our behalf.</p>
      <h2>Retention</h2>
      <p>We keep enquiry and early-access information for as long as needed to respond and follow up, and delete it on request or when it is no longer needed.</p>
      <h2>Your rights</h2>
      <p>You can ask to access, correct or delete your personal information, or object to how we use it, by emailing <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>. Depending on where you live, data-protection law (such as the Nigeria Data Protection Act 2023) may give you further rights.</p>
      <h2>Contact</h2>
      <p>Tracevia · <a className="underline" href={`mailto:${site.email}`}>{site.email}</a></p>
    </Legal>
  )
}
