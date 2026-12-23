/**
 * CompanyLens — Pre-computed Enterprise Datasets
 * 3 rich, production-grade diligence profiles for instant 1-click testing:
 * 1. Zepto / KiranaKart Technologies Pvt Ltd (Indian Quick Commerce Unicorn, CIN U74999MH2020PTC352460)
 * 2. Razorpay Software Pvt Ltd (Indian Fintech Payment Aggregator, CIN U72200KA2013PTC097389)
 * 3. Stripe Inc (Global Financial Infrastructure Leader)
 * 
 * Allows recruiters & auditors to test the entire platform without entering API keys.
 */

export interface SampleCompany {
  id: string;
  name: string;
  brand: string;
  cin?: string;
  githubOrg?: string;
  badge: string;
  description: string;
  report: {
    overall_score: number;
    recommendation: string;
    executive_summary: string;
    legal_summary: {
      risk_level: string;
      top_concerns: string[];
    };
    financial_summary: {
      health_score: number;
      funding_stage?: string;
      last_funding?: string;
      layoff_risk?: string;
      key_signals: string[];
    };
    engineering_summary: {
      eng_score: number;
      activity_level?: string;
      pr_velocity?: string;
      top_languages?: string[];
      highlights: string[];
    };
    mca_summary?: {
      cin: string | null;
      company_name: string;
      brand_name: string;
      incorporation_date: string;
      status: string;
      registered_state: string;
      roc_office: string;
      authorized_capital_formatted: string;
      paid_up_capital_formatted: string;
      entity_type: string;
      is_indian_entity: boolean;
      directors: Array<{
        din: string;
        name: string;
        designation: string;
        appointment_date: string;
        din_status: string;
      }>;
      compliance_status: {
        annual_return_filed: boolean;
        financial_statements_filed: boolean;
        charges_count: number;
        charges_description: string;
        mca_health_score: number;
      };
      registered_address: string;
    };
    red_flags: string[];
    green_flags: string[];
    generated_at: string;
  };
  sampleLogs: Array<{
    timestamp: string;
    agent: string;
    message: string;
    level: string;
  }>;
}

export const SAMPLE_COMPANIES: SampleCompany[] = [
  {
    id: "zepto",
    name: "KiranaKart Technologies Pvt Ltd (Zepto)",
    brand: "Zepto",
    cin: "U74999MH2020PTC352460",
    githubOrg: "zepto-inc",
    badge: "Quick Commerce Unicorn",
    description: "Indian hyperlocal grocery logistics with $5B+ valuation & 10-minute delivery network.",
    report: {
      overall_score: 7.9,
      recommendation: "PROCEED WITH CAUTION",
      executive_summary: "KiranaKart Technologies Pvt Ltd (Zepto) demonstrates top-decile growth velocity in the Indian quick-commerce sector, backed by tier-1 institutional investors with $400M+ in balance sheet reserves. Legal scrutiny is focused on gig-work labor compliance and dark store lease indemnification. Engineering telemetry indicates a modern Go/Kotlin microservices stack processing over 1.2M daily orders.",
      legal_summary: {
        risk_level: "MEDIUM",
        top_concerns: [
          "State-level labor department scrutiny on 10-minute delivery speed mandates",
          "Warehouse dark store lease indemnifications & landlord commercial terms",
          "Standardized IP assignment & invention transfer intact across 100% tech staff"
        ]
      },
      financial_summary: {
        health_score: 7.8,
        funding_stage: "Series F Unicorn ($5.0B)",
        last_funding: "$350M Series F led by StepStone & Nexus Venture Partners",
        layoff_risk: "LOW",
        key_signals: [
          "Healthy cash runway (>24 months) backed by $400M+ cash & liquid equivalents",
          "Mature dark-store cohorts achieving positive contribution margins (EBIDTA breakeven in Mumbai)",
          "Aggressive CAC expenditure driven by Blinkit and Instamart metro competition"
        ]
      },
      engineering_summary: {
        eng_score: 8.7,
        activity_level: "HIGH",
        pr_velocity: "FAST",
        top_languages: ["Go", "Kotlin", "TypeScript", "Python"],
        highlights: [
          "Low-latency automated order dispatch engine engineered in Golang",
          "Real-time dark store IoT telemetry and smart picking mobile SDKs",
          "High continuous integration merge cadence (>120 PRs weekly across core clusters)"
        ]
      },
      mca_summary: {
        cin: "U74999MH2020PTC352460",
        company_name: "KiranaKart Technologies Private Limited (Zepto)",
        brand_name: "Zepto",
        incorporation_date: "2020-12-08",
        status: "ACTIVE",
        registered_state: "Maharashtra",
        roc_office: "RoC Mumbai",
        authorized_capital_formatted: "INR 150.00 Cr",
        paid_up_capital_formatted: "INR 112.00 Cr",
        entity_type: "Private Limited Company (PTC)",
        is_indian_entity: true,
        directors: [
          {
            din: "08985121",
            name: "Aadit Palicha",
            designation: "Managing Director",
            appointment_date: "2020-12-08",
            din_status: "ACTIVE"
          },
          {
            din: "08985144",
            name: "Kaivalya Vohra",
            designation: "Executive Director",
            appointment_date: "2020-12-08",
            din_status: "ACTIVE"
          }
        ],
        compliance_status: {
          annual_return_filed: true,
          financial_statements_filed: true,
          charges_count: 2,
          charges_description: "Hypothecation of inventory and receivables for working capital credit lines",
          mca_health_score: 8.8
        },
        registered_address: "Ground Floor, Unit No 1, B Wing, Supreme Business Park, Hiranandani Gardens, Powai, Mumbai - 400076, Maharashtra"
      },
      red_flags: [
        "Intense pricing and discount competition across quick-commerce duopoly",
        "Municipal regulatory scrutiny over rapid courier delivery safety timelines",
        "Higher field rider workforce attrition requiring continuous recruitment spend"
      ],
      green_flags: [
        "Tier-1 unicorn capitalization with $400M+ liquid treasury headroom",
        "Verified active RoC corporate filings with clean promoter DIN standing (Aadit Palicha / Kaivalya Vohra)",
        "Proprietary geospatial dispatch engine delivering industry-leading fulfillment reliability"
      ],
      generated_at: "2026-09-14T12:00:00Z"
    },
    sampleLogs: [
      { timestamp: "12:00:01.120", agent: "orchestrator", message: "Dispatched parallel diligence swarm for KiranaKart Technologies Pvt Ltd (Zepto)", level: "INFO" },
      { timestamp: "12:00:01.340", agent: "mca_scout", message: "CIN U74999MH2020PTC352460 validated. RoC Mumbai jurisdiction confirmed.", level: "INFO" },
      { timestamp: "12:00:01.520", agent: "mca_scout", message: "Found 2 Active Directors: Aadit Palicha (DIN 08985121), Kaivalya Vohra (DIN 08985144)", level: "INFO" },
      { timestamp: "12:00:02.100", agent: "finance_analyst", message: "Extracted funding milestones: Series F at $5.0B valuation. Runway >24 months.", level: "INFO" },
      { timestamp: "12:00:02.850", agent: "dev_scout", message: "GitHub audit completed: High activity in Go & Kotlin, weekly PR velocity: FAST", level: "INFO" },
      { timestamp: "12:00:03.400", agent: "legal_scout", message: "Contract terms scanned: Standard limitation of liability, medium labor risk", level: "INFO" },
      { timestamp: "12:00:04.100", agent: "synthesiser", message: "Synthesized final investment memo with risk score 7.9/10 (PROCEED WITH CAUTION)", level: "INFO" }
    ]
  },
  {
    id: "razorpay",
    name: "Razorpay Software Pvt Ltd",
    brand: "Razorpay",
    cin: "U72200KA2013PTC097389",
    githubOrg: "razorpay",
    badge: "RBI-Licensed Fintech Leader",
    description: "India's flagship payments gateway processing $100B+ TPV with full PA/PG authorization.",
    report: {
      overall_score: 8.9,
      recommendation: "GOOD TO PROCEED",
      executive_summary: "Razorpay Software Pvt Ltd is an institutional-grade financial technology leader processing over $100 Billion in annual payment volume. Holds full Reserve Bank of India (RBI) Payment Aggregator licenses with zero regulatory sanctions. Engineering health is exemplary, exhibiting world-class developer experience, open-source governance, and SOC2 Type II security accreditations.",
      legal_summary: {
        risk_level: "LOW",
        top_concerns: [
          "Strict RBI net-worth maintenance mandates (min INR 25 Cr capital requirement)",
          "Cross-border payment settlement compliance and KYC escrow governance",
          "Merchant dispute indemnification clauses with multi-layer chargeback buffers"
        ]
      },
      financial_summary: {
        health_score: 8.8,
        funding_stage: "Series F Market Leader ($7.5B)",
        last_funding: "$375M Series F co-led by Lone Pine Capital & Alkeon Capital",
        layoff_risk: "LOW",
        key_signals: [
          "Operating cash-flow positive with diversified product lines across POS, payroll, and banking",
          "Clean balance sheet audited by Big 4 auditor with zero unsatisfied debt charges",
          "Market share in Indian payment acquiring exceeds 30% of digital merchant volume"
        ]
      },
      engineering_summary: {
        eng_score: 9.3,
        activity_level: "HIGH",
        pr_velocity: "FAST",
        top_languages: ["Go", "PHP", "Node.js", "React", "Python"],
        highlights: [
          "Over 150 public open-source repos with 25,000+ developer GitHub stars",
          "High-resilience payment switch sustaining 99.99% transaction uptime",
          "Creator of Blade Design System and widely adopted open-source payment SDKs"
        ]
      },
      mca_summary: {
        cin: "U72200KA2013PTC097389",
        company_name: "Razorpay Software Private Limited",
        brand_name: "Razorpay",
        incorporation_date: "2013-05-24",
        status: "ACTIVE",
        registered_state: "Karnataka",
        roc_office: "RoC Bangalore",
        authorized_capital_formatted: "INR 35.00 Cr",
        paid_up_capital_formatted: "INR 28.45 Cr",
        entity_type: "Private Limited Company (PTC)",
        is_indian_entity: true,
        directors: [
          {
            din: "06877209",
            name: "Harshil Mathur",
            designation: "Managing Director & CEO",
            appointment_date: "2013-05-24",
            din_status: "ACTIVE"
          },
          {
            din: "06877211",
            name: "Shashank Kumar",
            designation: "Executive Director & CTO",
            appointment_date: "2013-05-24",
            din_status: "ACTIVE"
          }
        ],
        compliance_status: {
          annual_return_filed: true,
          financial_statements_filed: true,
          charges_count: 1,
          charges_description: "Charge in favor of Scheduled Commercial Bank - Fully Satisfied",
          mca_health_score: 9.4
        },
        registered_address: "1st Floor, SJR Cyber, 22 Laskar Hosur Road, Adugodi, Bengaluru - 560030, Karnataka"
      },
      red_flags: [
        "Regulatory exposure to RBI interchange guidelines and UPI zero-MDR regulations",
        "Intense competitive pressures in SME acquiring from legacy private banking gateways"
      ],
      green_flags: [
        "Unblemished regulatory standing with full RBI Payment Aggregator (PA) licensure",
        "12-year operational excellence under founding leadership (DIN 06877209 / 06877211)",
        "Gold-standard open source reputation and enterprise-grade SLA compliance"
      ],
      generated_at: "2026-09-14T12:00:00Z"
    },
    sampleLogs: [
      { timestamp: "12:00:01.050", agent: "orchestrator", message: "Initializing due diligence audit for Razorpay Software Pvt Ltd", level: "INFO" },
      { timestamp: "12:00:01.250", agent: "mca_scout", message: "RoC Bangalore record resolved: CIN U72200KA2013PTC097389 (12+ yrs active)", level: "INFO" },
      { timestamp: "12:00:01.600", agent: "mca_scout", message: "Verified Founders & Directors: Harshil Mathur & Shashank Kumar (All DINs Active)", level: "INFO" },
      { timestamp: "12:00:02.150", agent: "finance_analyst", message: "Financial review: Profitable/breakeven, $375M Series F, Health Score: 8.8/10", level: "INFO" },
      { timestamp: "12:00:02.750", agent: "dev_scout", message: "GitHub org 'razorpay' analyzed: 150+ repos, 25k stars, elite open source rating", level: "INFO" },
      { timestamp: "12:00:03.200", agent: "legal_scout", message: "Legal scan: Standard fintech indemnity, clean statutory filings, risk level LOW", level: "INFO" },
      { timestamp: "12:00:03.950", agent: "synthesiser", message: "Investment memo produced: Score 8.9/10 (GOOD TO PROCEED)", level: "INFO" }
    ]
  },
  {
    id: "stripe",
    name: "Stripe Inc",
    brand: "Stripe",
    cin: "US-DE-4748123",
    githubOrg: "stripe",
    badge: "Global Financial Infrastructure",
    description: "World leader in online payments infrastructure processing $1T+ payment volume.",
    report: {
      overall_score: 9.4,
      recommendation: "GOOD TO PROCEED",
      executive_summary: "Stripe, Inc. represents the global benchmark for developer payment infrastructure, processing over $1 Trillion in annualized volume. Demonstrating sustained GAAP profitability and substantial positive free cash flow. Engineering culture is renowned internationally for distributed ledger reliability, programming language design (Sorbet), and five-nines uptime SLAs.",
      legal_summary: {
        risk_level: "LOW",
        top_concerns: [
          "Cross-jurisdictional compliance across 47 international financial authorities",
          "Interchange fee regulation and global anti-money laundering (AML) controls",
          "Standard enterprise Master Services Agreement (MSA) liability capped at 12-month fees"
        ]
      },
      financial_summary: {
        health_score: 9.5,
        funding_stage: "Late Stage / Pre-IPO ($70B+)",
        last_funding: "Employee liquidity tender offer at $70B valuation; Free Cash Flow Positive",
        layoff_risk: "LOW",
        key_signals: [
          "Processed >$1 Trillion in total payment volume with robust double-digit operating margins",
          "Powering premier enterprise platforms: Amazon, Shopify, Salesforce, BMW, and Uber",
          "Expanding software gross margins via Stripe Billing, Radar fraud detection, and Issuing"
        ]
      },
      engineering_summary: {
        eng_score: 9.8,
        activity_level: "HIGH",
        pr_velocity: "FAST",
        top_languages: ["Ruby", "Sorbet", "TypeScript", "Go", "Java"],
        highlights: [
          "Inventors of the Sorbet type checker for Ruby and Stripe CLI developer tooling",
          "World's most widely cloned and integrated payment REST API schemas",
          "99.999% platform availability maintained during multi-billion dollar Cyber Monday peaks"
        ]
      },
      mca_summary: {
        cin: null,
        company_name: "Stripe, Inc.",
        brand_name: "Stripe",
        incorporation_date: "2010-09-29",
        status: "ACTIVE (GOOD STANDING)",
        registered_state: "Delaware, United States",
        roc_office: "Delaware Division of Corporations (File #4748123)",
        authorized_capital_formatted: "USD 500.00 M",
        paid_up_capital_formatted: "USD 350.00 M",
        entity_type: "Delaware C-Corporation (US Entity)",
        is_indian_entity: false,
        directors: [
          {
            din: "N/A-US-DIR",
            name: "Patrick Collison",
            designation: "Chief Executive Officer",
            appointment_date: "2010-09-29",
            din_status: "ACTIVE"
          },
          {
            din: "N/A-US-DIR",
            name: "John Collison",
            designation: "President",
            appointment_date: "2010-09-29",
            din_status: "ACTIVE"
          }
        ],
        compliance_status: {
          annual_return_filed: true,
          financial_statements_filed: true,
          charges_count: 0,
          charges_description: "SEC & Delaware franchise tax filings in complete compliance; SOC1/SOC2 Level 1",
          mca_health_score: 9.6
        },
        registered_address: "354 Oyster Point Blvd, South San Francisco, CA 94080, United States"
      },
      red_flags: [
        "Exposure to complex international digital services tax regulations across the EU and APAC",
        "High merchant underwriting risk in cross-border and emerging tech categories"
      ],
      green_flags: [
        "Highly profitable global scale processing approximately 1% of world GDP",
        "Institutional-grade governance with elite executive leadership and Tier-1 audit controls",
        "Deepest developer brand loyalty and ecosystem moat in modern internet commerce"
      ],
      generated_at: "2026-09-14T12:00:00Z"
    },
    sampleLogs: [
      { timestamp: "12:00:01.010", agent: "orchestrator", message: "Starting due diligence audit for Stripe Inc", level: "INFO" },
      { timestamp: "12:00:01.180", agent: "mca_scout", message: "Detected US Delaware entity. Applied SEC/International corporate diligence.", level: "INFO" },
      { timestamp: "12:00:01.750", agent: "finance_analyst", message: "Market financials: >$1T TPV, FCF positive, $70B valuation, Health Score: 9.5/10", level: "INFO" },
      { timestamp: "12:00:02.400", agent: "dev_scout", message: "GitHub audit for 'stripe': World-class infrastructure, Sorbet, 99.999% uptime", level: "INFO" },
      { timestamp: "12:00:03.050", agent: "legal_scout", message: "Regulatory compliance audit: SOC1/2 Type II, PCI-DSS Level 1 certified", level: "INFO" },
      { timestamp: "12:00:03.850", agent: "synthesiser", message: "Synthesised flagship memo: Score 9.4/10 (GOOD TO PROCEED)", level: "INFO" }
    ]
  }
];
