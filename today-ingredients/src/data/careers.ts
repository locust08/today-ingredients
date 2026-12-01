/**
 * Career page job list. The footer annotation on Figma 2010:722 asks for the reference career
 * layout (https://chemlab.sites.locus-t.com/career): open positions on the left, the application
 * form on the right with the same fields.
 *
 * PLACEHOLDER: the client has not supplied any openings. These four roles are examples written
 * for review only; replace them with the client's real openings before launch. While
 * `jobsAreExamples` is true the page shows a note saying so.
 */
export const jobsAreExamples = true;

export type Job = { title: string; type: string; location: string; responsibilities: string[]; requirements: string[] };

export const jobs: Job[] = [
  {
    title: 'Production Supervisor',
    type: 'Full time',
    location: 'Klang, Selangor',
    responsibilities: [
      'Plan and supervise daily breadcrumb production to meet output and quality targets.',
      'Lead production operators and arrange shift schedules.',
      'Make sure food safety, Halal and GMP procedures are followed on the production floor.',
      'Report production output, downtime and material usage.',
    ],
    requirements: [
      'Diploma or degree in Food Technology, Engineering or a related field.',
      'At least 2 years of supervisory experience in food manufacturing.',
      'Able to work shifts.',
    ],
  },
  {
    title: 'QA / QC Executive',
    type: 'Full time',
    location: 'Klang, Selangor',
    responsibilities: [
      'Inspect raw materials, in-process and finished products against specifications.',
      'Maintain HACCP, ISO 22000 and Halal documentation and records.',
      'Handle customer complaints and corrective actions with the production team.',
      'Support internal and external audits.',
    ],
    requirements: [
      'Degree in Food Science, Food Technology, Microbiology or a related field.',
      'Knowledge of HACCP, GMP and Halal requirements.',
      'Fresh graduates are welcome to apply.',
    ],
  },
  {
    title: 'Sales Executive (Food Service & Export)',
    type: 'Full time',
    location: 'Klang, Selangor',
    responsibilities: [
      'Grow sales to food manufacturers, HORECA operators and distributors.',
      'Follow up on enquiries, prepare quotations and arrange product samples.',
      'Build long-term relationships with local and export customers.',
      'Share market and customer feedback with the R&D and production teams.',
    ],
    requirements: [
      'Diploma or degree in Business, Marketing or a related field.',
      'Experience in food ingredient or B2B sales is an advantage.',
      'Own transport and willing to travel.',
    ],
  },
  {
    title: 'Admin Executive',
    type: 'Full time',
    location: 'Klang, Selangor',
    responsibilities: [
      'Handle documents, correspondence and filing.',
      'Attend to calls, emails and walk-in visitors.',
      'Process purchase orders, delivery orders and invoices.',
      'Support the HR and accounts teams with daily administration.',
    ],
    requirements: [
      'Diploma in Business Administration or a related field.',
      'Organised, with good written and spoken English and Bahasa Malaysia.',
      'Comfortable with Microsoft Office.',
    ],
  },
];
