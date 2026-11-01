import Legal from './Legal.jsx'
import { site } from '../data/site.js'

export default function Terms() {
  return (
    <Legal title="Terms of Service" updated="1 November 2026">
      <p>These terms govern your use of {site.domain} and any early-access version of the Tracevia application we make available to you.</p>
      <h2>The service</h2>
      <p>Tracevia is software for recording and tracing product, supplier, batch, inspection and shipment information. It is in development. Early-access features may change, be incomplete or be withdrawn.</p>
      <h2>Your responsibilities</h2>
      <ul>
        <li>Provide accurate information and keep your account credentials secure.</li>
        <li>Make sure you have the right to upload any records you add.</li>
        <li>Remain responsible for your own quality, safety, recall and regulatory decisions.</li>
      </ul>
      <h2>AI-assisted output</h2>
      <p>Tracevia uses AI to extract document data, highlight patterns and answer questions. Output can be incomplete or wrong. Always check it against the source records before acting, especially for product holds, releases or recalls.</p>
      <h2>Acceptable use</h2>
      <p>Do not misuse the service, attempt to access other customers' data, interfere with its operation, or use it for anything unlawful.</p>
      <h2>Intellectual property</h2>
      <p>We own the Tracevia software, site and brand. You own the data you upload and give us permission to process it to provide the service.</p>
      <h2>Disclaimers and liability</h2>
      <p>The site, demo and early-access service are provided "as is" without warranties. To the extent the law allows, we are not liable for indirect or consequential losses, and our total liability is limited to the fees you paid us in the 12 months before the claim.</p>
      <h2>Changes</h2>
      <p>We may update these terms and will post the new version here with a new date.</p>
      <h2>Contact</h2>
      <p><a className="underline" href={`mailto:${site.email}`}>{site.email}</a></p>
    </Legal>
  )
}
