// Fictional sample data for the interactive demo. Not customer data.
export const suppliers = ['Kano Agro Mills', 'Delta Polymers Ltd', 'Ibadan Starch Co.', 'Lagos Pack Solutions', 'Supplier B — Ogun Cocoa']

export const batches = [
  { id: 'PB-2611-014', product: 'Chocolate Malt 400g', line: 'Line 2', date: '2026-10-28', lots: ['RM-COC-0931', 'RM-SUG-2210', 'PK-TIN-118'], supplier: 'Supplier B — Ogun Cocoa', status: 'On hold', qty: 4800, shipments: ['SH-7781', 'SH-7790'], inspection: 'Moisture 4.9% (limit 4.5%)' },
  { id: 'PB-2611-013', product: 'Chocolate Malt 400g', line: 'Line 2', date: '2026-10-27', lots: ['RM-COC-0931', 'RM-SUG-2208', 'PK-TIN-118'], supplier: 'Supplier B — Ogun Cocoa', status: 'Investigating', qty: 5200, shipments: ['SH-7774', 'SH-7779'], inspection: 'Moisture 4.6% (limit 4.5%)' },
  { id: 'PB-2611-012', product: 'Corn Flakes 500g', line: 'Line 1', date: '2026-10-27', lots: ['RM-CRN-5521', 'RM-SUG-2208'], supplier: 'Kano Agro Mills', status: 'Released', qty: 6100, shipments: ['SH-7772'], inspection: 'All checks passed' },
  { id: 'PB-2611-011', product: 'Custard Powder 1kg', line: 'Line 3', date: '2026-10-26', lots: ['RM-STA-3302', 'PK-POU-447'], supplier: 'Ibadan Starch Co.', status: 'Released', qty: 3900, shipments: ['SH-7768', 'SH-7770'], inspection: 'All checks passed' },
  { id: 'PB-2611-010', product: 'Chocolate Malt 900g', line: 'Line 2', date: '2026-10-25', lots: ['RM-COC-0927', 'RM-SUG-2205', 'PK-TIN-121'], supplier: 'Supplier B — Ogun Cocoa', status: 'Released', qty: 2600, shipments: ['SH-7761'], inspection: 'All checks passed' },
  { id: 'PB-2611-009', product: 'Corn Flakes 500g', line: 'Line 1', date: '2026-10-24', lots: ['RM-CRN-5519', 'PK-BOX-902'], supplier: 'Kano Agro Mills', status: 'Released', qty: 6000, shipments: ['SH-7755', 'SH-7758'], inspection: 'All checks passed' },
  { id: 'PB-2611-008', product: 'Custard Powder 1kg', line: 'Line 3', date: '2026-10-23', lots: ['RM-STA-3299', 'PK-POU-445'], supplier: 'Ibadan Starch Co.', status: 'Investigating', qty: 4100, shipments: ['SH-7751'], inspection: 'Seal integrity: 3 of 50 pouches failed' },
  { id: 'PB-2611-007', product: 'Chocolate Malt 400g', line: 'Line 2', date: '2026-10-22', lots: ['RM-COC-0924', 'RM-SUG-2201', 'PK-TIN-115'], supplier: 'Supplier B — Ogun Cocoa', status: 'Released', qty: 5000, shipments: ['SH-7744', 'SH-7747'], inspection: 'Moisture 4.3% (limit 4.5%)' },
]

export const investigations = [
  { id: 'INV-031', title: 'High moisture — Chocolate Malt', owner: 'A. Okafor', opened: '2026-10-29', severity: 'High', batches: 2, shipments: 4, step: 'Contain' },
  { id: 'INV-030', title: 'Pouch seal failures — Custard 1kg', owner: 'T. Bello', opened: '2026-10-24', severity: 'Medium', batches: 1, shipments: 1, step: 'Root cause' },
  { id: 'INV-028', title: 'Foreign matter complaint — Corn Flakes', owner: 'A. Okafor', opened: '2026-10-15', severity: 'Low', batches: 1, shipments: 2, step: 'Closed' },
]

export const activity = [
  ['09:42', 'COA for RM-COC-0931 parsed — moisture 6.8% reported by supplier'],
  ['09:18', 'PB-2611-014 placed on hold by A. Okafor'],
  ['08:55', 'Inspection sheet uploaded for PB-2611-013'],
  ['Yesterday', 'INV-030 root-cause notes added by T. Bello'],
]
