export interface PlatformModule {
  number: string;
  title: string;
  items: string[];
}

export interface InHousePlatform {
  id: 'fleet-management-system' | 'service-desk' | 'hims';
  slug: string;
  index: string;
  shortTitle: string;
  title: string;
  tagline: string;
  summary: string;
  overview: string[];
  modules: PlatformModule[];
  businessValue: string[];
}

export interface CollaborationProduct {
  name: string;
  subtitle: string;
  description: string;
  domain: string;
  imageSrc?: string;
}

export interface CollaborationDomain {
  id: string;
  name: string;
  products: CollaborationProduct[];
}

export const COMPANY = {
  legalName: 'Hivecrest Technologies Private Limited',
  headerName: 'Hivecrest Technologies',
  tagline: 'Turning your problems into remarkable solutions.',
  about:
    'Hivecrest Technologies Private Limited is a technology-driven startup specialising in intelligent software, automation systems, and enterprise platforms. We bring together engineering expertise and business understanding under our guiding principle, “Turning your problems into remarkable solutions.”',
  address: '176/2A, Kumarapalayam, Namakkal-638007',
  email: 'hivecrest.technologies@gmail.com',
  logoSrc: '/assets/hivecrest.webp',
  markSrc: '/assets/Hivecrest_Logo.png',
  vision:
    'To become a globally recognised technology company that shapes the future of businesses through innovation, intelligence, and digital excellence.',
  mission: [
    'Build transformative technology products that redefine how businesses operate, innovate, and scale.',
    'Make intelligent technologies accessible to organisations of every size.',
    'Drive continuous innovation through research, engineering excellence, and forward-thinking solutions.',
    'Create exceptional customer value through scalable, reliable, and future-ready technologies.',
    'Build a globally competitive technology ecosystem that creates lasting economic and societal impact.',
  ],
  recognition: [
    {
      id: 'dpiit',
      title: 'DPIIT – Recognised Startup',
    },
    {
      id: 'itnt',
      title: 'Incubated at iTNT Hub',
    },
  ],
  founder: {
    heading: 'A Message from the Founder',
    quote: '“Great innovations begin with the courage to solve real problems.”',
    paragraphs: [
      'Throughout my journey as an engineer, I have had the opportunity to work on challenging projects, develop new products, and experience firsthand how technology can solve real-world problems.',
      'One of the most valuable lessons I have learned is that meaningful innovation begins with understanding a problem, not simply building a solution.',
      'That belief inspired me to establish Hivecrest Technologies. For me, Hivecrest is more than a business — it is an opportunity to turn ideas into impact, bring talented people together, and create technology that genuinely makes a difference.',
      'As we grow, my ambition is to build a company that people trust, customers value, and our team feels proud to be part of.',
    ],
    name: 'Pooveandhan Elangovan',
    role: 'Founder & Chief Executive Officer',
    org: 'Hivecrest Technologies Private Limited',
    portraitSrc: '/assets/founder-portrait.webp',
  },
} as const;

export const IN_HOUSE_PLATFORMS: InHousePlatform[] = [
  {
    id: 'fleet-management-system',
    slug: '/works/fleet-management-system',
    index: '01',
    shortTitle: 'Fleet Management System',
    title: 'Fleet Management System',
    tagline: 'Complete Visibility. Smarter Fleet Operations. Better Control.',
    summary:
      'An integrated enterprise platform designed to streamline and manage end-to-end fleet and transportation operations.',
    overview: [
      'The Hivecrest Fleet Management System is an integrated enterprise platform designed to streamline and manage end-to-end fleet and transportation operations. It provides organizations with a centralized environment to monitor vehicles, manage drivers, coordinate trips, maintain statutory documentation, oversee maintenance activities and track financial performance.',
      'The platform brings multiple operational functions together, helping fleet operators improve coordination, minimize manual administration and gain better visibility into their transportation activities.',
    ],
    modules: [
      {
        number: '01',
        title: 'Fleet & Vehicle Management',
        items: [
          'Centralized vehicle registration and profile management.',
          'Vehicle availability and status monitoring.',
          'Driver-to-vehicle allocation.',
          'Vehicle document storage and tracking.',
          'Fleet utilization and performance monitoring.',
        ],
      },
      {
        number: '02',
        title: 'Trip & Transportation Management',
        items: [
          'Transportation booking and trip scheduling.',
          'Trip allocation and delivery coordination.',
          'Contract-based and spot booking management.',
          'Trip status and turnaround monitoring.',
          'Proof of delivery management.',
        ],
      },
      {
        number: '03',
        title: 'Driver & Crew Management',
        items: [
          'Driver and crew profile management.',
          'Driver allocation and scheduling.',
          'Driver advances, allowances and settlements.',
          'Crew assignment and operational records.',
        ],
      },
      {
        number: '04',
        title: 'Document & Compliance Management',
        items: [
          'Vehicle RC and insurance tracking.',
          'Fitness certificate and permit monitoring.',
          'PUC and road tax documentation.',
          'Document expiry alerts and tracking.',
          'Automated extraction of vehicle information from uploaded documents.',
        ],
      },
      {
        number: '05',
        title: 'Maintenance Management',
        items: [
          'Preventive maintenance scheduling.',
          'Vehicle inspection records.',
          'Breakdown and service history.',
          'Maintenance work orders.',
          'Maintenance activity tracking.',
        ],
      },
      {
        number: '06',
        title: 'Financial Management',
        items: [
          'Freight billing and payment tracking.',
          'Trip-wise expense management.',
          'Fuel expense reconciliation.',
          'Toll expense tracking.',
          'Trip profitability analysis.',
        ],
      },
      {
        number: '07',
        title: 'Analytics & Reporting',
        items: [
          'Fleet performance dashboards.',
          'Vehicle utilization reports.',
          'Operational performance monitoring.',
          'Financial and expense reports.',
          'Business insights for management decisions.',
        ],
      },
    ],
    businessValue: [
      'Centralizes fleet operations on a unified platform.',
      'Improves vehicle and driver visibility.',
      'Simplifies documentation and compliance tracking.',
      'Reduces manual administrative processes.',
      'Supports better cost control and operational decisions.',
    ],
  },
  {
    id: 'service-desk',
    slug: '/works/service-desk',
    index: '02',
    shortTitle: 'Service Desk',
    title: 'Service Desk',
    tagline: 'Turning Every Customer Call into Better Service Experiences.',
    summary:
      'An AI-powered call intelligence and ICRE development platform designed for automotive service centres and workshops.',
    overview: [
      'Hivecrest Service Desk is an AI-powered call intelligence and ICRE development platform designed for automotive service centres and workshops.',
      'Customer interactions play an important role in service quality and customer satisfaction. However, manually evaluating calls, identifying communication gaps and monitoring service advisor performance can be challenging.',
      'Service Desk transforms customer conversations into structured information and actionable insights. It helps service managers understand interaction quality, identify improvement opportunities and strengthen customer engagement through intelligent call analysis.',
    ],
    modules: [
      {
        number: '01',
        title: 'MOM AI Transcription',
        items: [
          'Converts recorded customer calls into structured text.',
          'Generates searchable call transcripts.',
          'Helps service teams review customer conversations.',
          'Supports structured documentation of customer interactions.',
        ],
      },
      {
        number: '02',
        title: 'Tone Analysis',
        items: [
          'Identifies communication tone during customer interactions.',
          'Highlights calm, harsh and neutral communication patterns.',
          'Helps evaluate the quality of customer conversations.',
          'Supports identification of communication improvement areas.',
        ],
      },
      {
        number: '03',
        title: 'Call Classification',
        items: [
          'Categorizes calls into technical, non-technical and feedback-related interactions.',
          'Organizes customer conversations for easier analysis.',
          'Helps identify recurring customer concerns.',
          'Supports structured call monitoring.',
        ],
      },
      {
        number: '04',
        title: 'Actionable Reports & Insights',
        items: [
          'Generates structured call analysis reports.',
          'Provides role-based reporting for service managers.',
          'Highlights communication gaps and improvement areas.',
          'Supports informed service management decisions.',
        ],
      },
      {
        number: '05',
        title: 'ICRE Performance Insights',
        items: [
          'Helps evaluate individual ICRE communication performance.',
          'Identifies potential training requirements.',
          'Supports continuous improvement in customer engagement.',
          'Provides insights into service communication quality.',
        ],
      },
      {
        number: '06',
        title: 'Repeated Call Prevention',
        items: [
          'Identifies repeated customer outreach patterns.',
          'Helps monitor unnecessary follow-up interactions.',
          'Supports improved customer communication coordination.',
          'Encourages more efficient service operations.',
        ],
      },
      {
        number: '07',
        title: 'Customer Interaction Intelligence',
        items: [
          'Converts customer call data into structured insights.',
          'Helps service teams understand communication patterns.',
          'Supports better customer engagement strategies.',
          'Improves visibility into service interaction performance.',
        ],
      },
    ],
    businessValue: [
      'Improves customer communication quality.',
      'Strengthens ICRE performance monitoring.',
      'Reduces unnecessary repeated customer interactions.',
      'Helps identify employee training requirements.',
      'Enables data-driven service management.',
      'Supports better customer service experiences.',
    ],
  },
  {
    id: 'hims',
    slug: '/works/hims',
    index: '03',
    shortTitle: 'HIMS',
    title: 'Hospital Information Management System (HIMS)',
    tagline: 'Connected Healthcare. Streamlined Hospital Operations.',
    summary:
      'An integrated digital platform designed to streamline hospital administration, patient information management and clinical workflows.',
    overview: [
      'The Hivecrest Hospital Information Management System (HIMS) is an integrated digital platform designed to streamline hospital administration, patient information management and clinical workflows.',
      'Managing multiple hospital departments, patient records, appointments, billing and administrative activities can create operational complexity.',
      'HIMS brings these essential functions together through a centralized platform, enabling healthcare organizations to manage patient-related information and coordinate departmental operations more efficiently.',
    ],
    modules: [
      {
        number: '01',
        title: 'Patient Registration & Management',
        items: [
          'Digital patient registration.',
          'Centralized patient profiles.',
          'Patient information management.',
          'Patient history and record accessibility.',
          'Organized patient data management.',
        ],
      },
      {
        number: '02',
        title: 'Outpatient Management (OP)',
        items: [
          'OP registration and patient management.',
          'Appointment scheduling.',
          'Consultation workflow management.',
          'OP billing and payment records.',
          'Outpatient activity tracking.',
        ],
      },
      {
        number: '03',
        title: 'Inpatient Management (IP)',
        items: [
          'Patient admission management.',
          'Inpatient record maintenance.',
          'Patient transfer management.',
          'Discharge workflow management.',
          'Inpatient operational coordination.',
        ],
      },
      {
        number: '04',
        title: 'Electronic Medical Records (EMR)',
        items: [
          'Centralized electronic patient records.',
          'Clinical documentation management.',
          'Patient medical history.',
          'Organized healthcare information.',
          'Improved accessibility to patient records.',
        ],
      },
      {
        number: '05',
        title: 'Doctor & Staff Management',
        items: [
          'Doctor profile management.',
          'Healthcare professional information.',
          'Staff scheduling.',
          'Departmental access management.',
          'Staff administration.',
        ],
      },
      {
        number: '06',
        title: 'Pharmacy Management',
        items: [
          'Medicine inventory management.',
          'Pharmacy stock monitoring.',
          'Medicine dispensing records.',
          'Pharmacy operational management.',
        ],
      },
      {
        number: '07',
        title: 'Laboratory Management',
        items: [
          'Laboratory test request management.',
          'Sample tracking.',
          'Laboratory reporting.',
          'Organized laboratory workflows.',
        ],
      },
      {
        number: '08',
        title: 'Billing & Financial Management',
        items: [
          'Patient billing management.',
          'Payment tracking.',
          'Financial record maintenance.',
          'Billing-related operational reporting.',
        ],
      },
      {
        number: '09',
        title: 'Reports & Analytics',
        items: [
          'Hospital operational reports.',
          'Administrative dashboards.',
          'Departmental performance insights.',
          'Patient-related reporting.',
          'Management information for decision-making.',
        ],
      },
      {
        number: '10',
        title: 'Integrated Hospital Operations',
        items: [
          'Centralized departmental workflows.',
          'Coordinated administrative operations.',
          'Connected patient information management.',
          'Improved information accessibility across hospital functions.',
        ],
      },
    ],
    businessValue: [
      'Digitizes essential hospital operations.',
      'Improves patient information management.',
      'Reduces administrative complexity.',
      'Streamlines clinical and departmental workflows.',
      'Supports coordinated hospital management.',
      'Improves operational visibility and reporting.',
    ],
  },
];

export const COLLABORATIONS = {
  title: 'Collaborations',
  subtitle: 'Expanding Enterprise Technology Capabilities Through Collaboration',
  partnerName: 'GJ Global IT Ventures Private Limited',
  portfolioHeading: 'GJ Global Product Portfolio',
  intro:
    'Through its development collaboration with GJ Global IT Ventures Private Limited, Hivecrest Technologies extends its technology offerings across additional enterprise domains.',
  separationNote:
    "The following products are part of the GJ Global portfolio and are presented separately from Hivecrest's in-house products.",
  domains: [
    {
      id: 'education-management',
      name: 'Education Management',
      products: [
        {
          name: 'GJ',
          subtitle: 'Education Management System',
          domain: 'Education Management',
          imageSrc: '/assets/portfolio/gj_edu.webp',
          description:
            'A digital platform designed to support educational institution administration, including admissions, student records, attendance and academic management.',
        },
        {
          name: 'GJ LMS',
          subtitle: 'Learning Management System',
          domain: 'Education Management',
          description:
            'A digital learning platform designed to support online learning activities, academic content delivery and learning management.',
        },
      ],
    },
    {
      id: 'hr-workforce-management',
      name: 'HR & Workforce Management',
      products: [
        {
          name: 'Attendix',
          subtitle: 'Smart Attendance Management',
          domain: 'HR & Workforce Management',
          imageSrc: '/assets/portfolio/attendix.webp',
          description:
            'A workforce attendance management solution designed to support employee attendance tracking and organizational workforce monitoring.',
        },
        {
          name: 'PeopleOps Pro',
          subtitle: 'HR & Workforce Management',
          domain: 'HR & Workforce Management',
          description:
            'An enterprise platform designed to support human resource administration, employee management and workforce operations.',
        },
      ],
    },
    {
      id: 'retail-commerce',
      name: 'Retail & Commerce',
      products: [
        {
          name: 'BizPro',
          subtitle: 'Retail & Business Management',
          domain: 'Retail & Commerce',
          description:
            'A business management solution designed to support digital retail operations and day-to-day business management activities.',
        },
      ],
    },
    {
      id: 'asset-facility-management',
      name: 'Asset & Facility Management',
      products: [
        {
          name: 'AssetPro',
          subtitle: 'Asset Management System',
          domain: 'Asset & Facility Management',
          imageSrc: '/assets/portfolio/assetpro.webp',
          description:
            'A centralized solution designed to support asset tracking, asset records and maintenance-related management.',
        },
        {
          name: 'PMS360',
          subtitle: 'Property Management System',
          domain: 'Asset & Facility Management',
          description:
            'A property management solution designed to support property-related administration and operational management.',
        },
        {
          name: 'BMS360',
          subtitle: 'Building Management System',
          domain: 'Asset & Facility Management',
          description:
            'A building management solution designed to support building operations and facility management activities.',
        },
      ],
    },
    {
      id: 'automotive',
      name: 'Automotive',
      products: [
        {
          name: 'AutoCare 360',
          subtitle: 'Garage Management System',
          domain: 'Automotive',
          imageSrc: '/assets/portfolio/autocare_360.webp',
          description:
            'A digital platform designed for automotive garages and service centres to manage service bookings, job cards, inventory, billing and customer service operations.',
        },
      ],
    },
    {
      id: 'smart-parking',
      name: 'Smart Parking',
      products: [
        {
          name: 'ParkEZY',
          subtitle: 'Smart Parking Management System',
          domain: 'Smart Parking',
          imageSrc: '/assets/portfolio/parkezy.webp',
          description:
            'A smart parking solution designed to support parking access, parking slot availability, automated allocation and digital payment management.',
        },
      ],
    },
    {
      id: 'hospitality-guest-services',
      name: 'Hospitality & Guest Services',
      products: [
        {
          name: 'GJ Concierge',
          subtitle: 'Hospitality & Service Management',
          domain: 'Hospitality & Guest Services',
          imageSrc: '/assets/portfolio/gj_concierge.webp',
          description:
            'A digital hospitality solution designed to streamline guest services, service requests, QR-based interactions and operational coordination.',
        },
      ],
    },
  ] satisfies CollaborationDomain[],
} as const;
