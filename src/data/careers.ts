// Careers page content. Edit this file to add, change or remove roles.

/** Where general applications from the Careers form are sent. */
export const CAREERS_EMAIL = 'careers@blackmirrorpro.com';

export interface Role {
  id: string;
  title: string;
  /** e.g. 'Full-time', 'Freelance', 'Internship' */
  type: string;
  /** e.g. 'Multan', 'Multan / on location' */
  location: string;
  summary: string;
  /** What the person will do. */
  responsibilities: string[];
  /** What we're looking for. */
  requirements: string[];
  /** Pay / compensation details (optional). */
  compensation?: string[];
  /** How the application works (optional). */
  applyNote?: string;
  /** External application form; if set, "Apply" opens it instead of the site form. */
  applyUrl?: string;
}

// Open roles. Leave empty to show the "no open roles, apply anyway" message.
export const OPEN_ROLES: Role[] = [
  {
    id: 'business-development-associate',
    title: 'Business Development Associate',
    type: 'Part-time · Commission-based',
    location: 'Remote, Pakistan',
    summary:
      "A performance-based role for someone who understands sales, enjoys building business relationships and knows how to turn prospects into paying clients. You'll own the whole client acquisition process, from finding potential businesses to negotiating and closing production projects. This is not a data-entry or basic lead-generation role: we need someone who can actually sell.",
    responsibilities: [
      'Identify brands and businesses that need commercial production.',
      'Research founders, business owners, marketing managers and decision-makers.',
      'Generate qualified leads through LinkedIn, Instagram, email and other platforms.',
      'Start professional conversations with potential clients.',
      "Pitch BMP's commercial production services.",
      'Understand client requirements and campaign objectives.',
      'Arrange discovery calls and meetings.',
      'Manage follow-ups and client relationships.',
      'Prepare proposals and quotations using approved pricing.',
      'Handle negotiations and close projects.',
      'Keep an organised sales pipeline and CRM.',
      'Coordinate smooth client handovers to the production team.',
    ],
    requirements: [
      "Bachelor's degree.",
      'Previous experience in B2B sales or business development.',
      'Strong communication and negotiation skills.',
      'Confidence approaching business owners and decision-makers.',
      'Experience with LinkedIn prospecting and cold outreach.',
      'Ability to independently generate and close business.',
      'Strong written and spoken English.',
      'Self-motivated, organised and target-oriented.',
      'An advantage: experience in advertising agencies, digital marketing, creative agencies or video production sales.',
    ],
    compensation: [
      '100% performance-based commission. No fixed monthly salary.',
      '20% commission on collected project gross profit for clients you independently source and close.',
      '10% commission on follow-up projects from clients you brought in, for six months, subject to continued account management.',
      'Commission is paid according to collected client payments and reconciled project costs.',
      'Flexible working hours, working remotely from anywhere in Pakistan.',
      'Part-time, independent contractor role: earnings depend on business you successfully bring in and complete.',
    ],
    applyNote:
      "Apply through our application form. You'll be asked for your professional background and sales experience, examples of clients you've personally acquired and closed, your approach to finding clients, a 60–90 second video introduction, and your availability and confirmation of the commission-based structure. Shortlisted candidates will be invited to an interview and a practical sales assessment.",
    applyUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfWLIUtd3bgg5RtJjB73FHeWqXwHNhRtTGuUxcZk57j5S4CAA/viewform',
  },
];

/** Why work with the studio (plain language, no promises we can't keep). */
export const WHY_JOIN = [
  { title: 'Real client work', text: 'Commercials, brand films and documentaries for real businesses, not practice projects.' },
  { title: 'One team, every stage', text: 'See a film through from the first idea and planning to the shoot, edit, colour and delivery.' },
  { title: 'Learn on real sets', text: 'Work alongside experienced directors and crew, with professional cameras, lighting and sound.' },
  { title: 'Based in Multan', text: 'A Multan studio with projects across Pakistan, and travel when a shoot needs it.' },
];
