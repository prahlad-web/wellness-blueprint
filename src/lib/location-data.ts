export interface Service {
  slug: string;
  name: string;
  shortName: string;
  category: "debt" | "home";
  description: string;
  benefits: string[];
  process: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
}

export interface City {
  slug: string;
  name: string;
  population?: number;
}

export interface State {
  slug: string;
  name: string;
  abbr: string;
  cities: City[];
}

export const services: Service[] = [
  {
    slug: "debt-relief",
    name: "Debt Relief",
    shortName: "Debt Relief",
    category: "debt",
    description: "Professional debt relief services to help you regain financial freedom and reduce your overall debt burden.",
    benefits: [
      "Reduce total debt by up to 50%",
      "Lower monthly payments",
      "Stop collection calls",
      "One affordable payment",
      "Expert negotiation on your behalf",
    ],
    process: [
      { title: "Free Consultation", description: "Speak with a certified debt specialist to review your financial situation and explore your options." },
      { title: "Custom Plan", description: "Receive a personalized debt relief plan tailored to your specific needs and budget." },
      { title: "Debt Freedom", description: "Watch your debt decrease as our experts negotiate with creditors on your behalf." },
    ],
    faqs: [
      { question: "How much can debt relief reduce my debt?", answer: "Many clients see reductions of 30-50% on their unsecured debts, though results vary based on individual circumstances and creditor negotiations." },
      { question: "Will debt relief affect my credit score?", answer: "Debt relief programs may temporarily impact your credit score. However, many people find their scores recover and improve once they become debt-free." },
      { question: "How long does the debt relief process take?", answer: "Most debt relief programs take 24-48 months to complete, depending on your total debt amount and monthly budget." },
    ],
  },
  {
    slug: "debt-consolidation",
    name: "Debt Consolidation",
    shortName: "Debt Consolidation",
    category: "debt",
    description: "Combine multiple debts into a single, manageable monthly payment with potentially lower interest rates.",
    benefits: [
      "Single monthly payment",
      "Potentially lower interest rates",
      "Simplified finances",
      "Fixed repayment timeline",
      "May improve credit over time",
    ],
    process: [
      { title: "Assessment", description: "Review all your current debts, interest rates, and monthly payments to understand your situation." },
      { title: "Loan Matching", description: "Get matched with consolidation loan options that fit your credit profile and financial goals." },
      { title: "Consolidate & Save", description: "Combine your debts into one loan with a single payment and start saving money." },
    ],
    faqs: [
      { question: "What types of debt can be consolidated?", answer: "Most unsecured debts can be consolidated, including credit cards, medical bills, personal loans, and store cards." },
      { question: "Do I need good credit for debt consolidation?", answer: "While better credit may qualify you for lower rates, there are consolidation options available for various credit profiles." },
      { question: "How much can I save with debt consolidation?", answer: "Savings depend on your current interest rates and loan terms. Many people save thousands in interest over the life of their loan." },
    ],
  },
  {
    slug: "credit-card-debt-relief",
    name: "Credit Card Debt Relief",
    shortName: "Credit Card Relief",
    category: "debt",
    description: "Specialized programs designed to help you eliminate high-interest credit card debt and regain control of your finances.",
    benefits: [
      "Reduce credit card balances",
      "Lower or eliminate interest charges",
      "Stop late fees and penalties",
      "Professional creditor negotiation",
      "Path to financial freedom",
    ],
    process: [
      { title: "Debt Review", description: "Analyze your credit card debts, balances, and interest rates to determine the best approach." },
      { title: "Strategy Development", description: "Create a customized plan to tackle your credit card debt efficiently." },
      { title: "Execute & Monitor", description: "Implement the plan and track your progress toward becoming credit card debt-free." },
    ],
    faqs: [
      { question: "Can I still use credit cards during the program?", answer: "Most programs require you to stop using credit cards to ensure successful debt elimination and prevent adding new debt." },
      { question: "How is credit card debt relief different from bankruptcy?", answer: "Credit card debt relief negotiates with creditors to reduce your debt, while bankruptcy is a legal process with more significant credit implications." },
      { question: "Will creditors stop calling me?", answer: "Once enrolled in a program, communication typically shifts to the debt relief company, significantly reducing creditor calls." },
    ],
  },
  {
    slug: "solar-installation",
    name: "Solar Installation",
    shortName: "Solar",
    category: "home",
    description: "Professional solar panel installation to reduce energy costs and increase your home's value with clean, renewable energy.",
    benefits: [
      "Reduce electricity bills by 50-90%",
      "Federal tax credits available",
      "Increase home value",
      "Energy independence",
      "Environmental sustainability",
    ],
    process: [
      { title: "Site Assessment", description: "Professional evaluation of your roof, sun exposure, and energy needs to design the optimal system." },
      { title: "Custom Design", description: "Receive a tailored solar system design with projected savings and financing options." },
      { title: "Installation", description: "Licensed installers complete your solar installation, typically in 1-3 days." },
    ],
    faqs: [
      { question: "How much does solar installation cost?", answer: "Costs vary by system size and location, but federal tax credits can offset 30% of installation costs. Many homeowners pay $0 down with financing." },
      { question: "How long do solar panels last?", answer: "Quality solar panels are warranted for 25-30 years and can continue producing power well beyond that timeframe." },
      { question: "What happens on cloudy days or at night?", answer: "Solar systems connect to the grid, allowing you to draw power when needed and often earn credits for excess production." },
    ],
  },
  {
    slug: "roofing-services",
    name: "Roofing Services",
    shortName: "Roofing",
    category: "home",
    description: "Expert roofing services from repairs to complete replacements, protecting your home and family.",
    benefits: [
      "Protect your home investment",
      "Improve energy efficiency",
      "Increase property value",
      "Licensed & insured contractors",
      "Warranty protection",
    ],
    process: [
      { title: "Free Inspection", description: "Comprehensive roof inspection to assess condition, identify issues, and determine repair or replacement needs." },
      { title: "Detailed Quote", description: "Receive a transparent quote with material options, timeline, and financing available." },
      { title: "Professional Installation", description: "Experienced crews complete your roofing project efficiently and cleanly." },
    ],
    faqs: [
      { question: "How do I know if I need a new roof?", answer: "Signs include missing/damaged shingles, leaks, age over 20 years, and visible sagging. A professional inspection can confirm." },
      { question: "How long does roof replacement take?", answer: "Most residential roof replacements are completed in 1-3 days, weather permitting." },
      { question: "Do you offer financing for roofing?", answer: "Yes, our partner contractors offer various financing options to make your roofing project affordable." },
    ],
  },
  {
    slug: "hvac-services",
    name: "HVAC Services",
    shortName: "HVAC",
    category: "home",
    description: "Heating, ventilation, and air conditioning services to keep your home comfortable year-round.",
    benefits: [
      "Improved home comfort",
      "Lower energy bills",
      "Better air quality",
      "Extended equipment life",
      "24/7 emergency service available",
    ],
    process: [
      { title: "System Evaluation", description: "Thorough assessment of your current HVAC system and home comfort needs." },
      { title: "Recommendations", description: "Receive options for repair, maintenance, or upgrade with pricing and energy savings estimates." },
      { title: "Expert Service", description: "Certified HVAC technicians complete the work efficiently with minimal disruption." },
    ],
    faqs: [
      { question: "How often should HVAC be serviced?", answer: "Annual maintenance is recommended—ideally before heating and cooling seasons—to ensure efficiency and prevent breakdowns." },
      { question: "When should I replace my HVAC system?", answer: "Consider replacement if your system is 15+ years old, needs frequent repairs, or no longer efficiently heats/cools your home." },
      { question: "What size HVAC system do I need?", answer: "System size depends on your home's square footage, insulation, climate, and other factors. A professional assessment ensures proper sizing." },
    ],
  },
  {
    slug: "plumbing-services",
    name: "Plumbing Services",
    shortName: "Plumbing",
    category: "home",
    description: "Licensed plumbing professionals for repairs, installations, and emergency services throughout your area.",
    benefits: [
      "24/7 emergency availability",
      "Licensed & insured plumbers",
      "Upfront pricing",
      "Quality workmanship guaranteed",
      "Full range of services",
    ],
    process: [
      { title: "Diagnosis", description: "Expert plumbers identify the issue using advanced diagnostic tools and techniques." },
      { title: "Upfront Quote", description: "Receive a clear, detailed quote before any work begins—no hidden fees or surprises." },
      { title: "Professional Repair", description: "Skilled plumbers complete the job right the first time with quality materials." },
    ],
    faqs: [
      { question: "Do you handle plumbing emergencies?", answer: "Yes, our network includes plumbers offering 24/7 emergency services for urgent issues like burst pipes and major leaks." },
      { question: "What plumbing services are offered?", answer: "Services include repairs, drain cleaning, water heater installation, pipe replacement, fixture installation, and more." },
      { question: "Are the plumbers licensed?", answer: "Yes, all plumbers in our network are licensed, insured, and background-checked for your peace of mind." },
    ],
  },
];

export const states: State[] = [
  {
    slug: "alabama",
    name: "Alabama",
    abbr: "AL",
    cities: [
      { slug: "birmingham", name: "Birmingham" },
      { slug: "montgomery", name: "Montgomery" },
      { slug: "huntsville", name: "Huntsville" },
      { slug: "mobile", name: "Mobile" },
      { slug: "tuscaloosa", name: "Tuscaloosa" },
    ],
  },
  {
    slug: "arizona",
    name: "Arizona",
    abbr: "AZ",
    cities: [
      { slug: "phoenix", name: "Phoenix" },
      { slug: "tucson", name: "Tucson" },
      { slug: "mesa", name: "Mesa" },
      { slug: "scottsdale", name: "Scottsdale" },
      { slug: "chandler", name: "Chandler" },
      { slug: "gilbert", name: "Gilbert" },
      { slug: "tempe", name: "Tempe" },
    ],
  },
  {
    slug: "california",
    name: "California",
    abbr: "CA",
    cities: [
      { slug: "los-angeles", name: "Los Angeles" },
      { slug: "san-diego", name: "San Diego" },
      { slug: "san-jose", name: "San Jose" },
      { slug: "san-francisco", name: "San Francisco" },
      { slug: "fresno", name: "Fresno" },
      { slug: "sacramento", name: "Sacramento" },
      { slug: "long-beach", name: "Long Beach" },
      { slug: "oakland", name: "Oakland" },
      { slug: "bakersfield", name: "Bakersfield" },
      { slug: "anaheim", name: "Anaheim" },
      { slug: "irvine", name: "Irvine" },
      { slug: "riverside", name: "Riverside" },
    ],
  },
  {
    slug: "colorado",
    name: "Colorado",
    abbr: "CO",
    cities: [
      { slug: "denver", name: "Denver" },
      { slug: "colorado-springs", name: "Colorado Springs" },
      { slug: "aurora", name: "Aurora" },
      { slug: "fort-collins", name: "Fort Collins" },
      { slug: "boulder", name: "Boulder" },
    ],
  },
  {
    slug: "florida",
    name: "Florida",
    abbr: "FL",
    cities: [
      { slug: "miami", name: "Miami" },
      { slug: "orlando", name: "Orlando" },
      { slug: "tampa", name: "Tampa" },
      { slug: "jacksonville", name: "Jacksonville" },
      { slug: "fort-lauderdale", name: "Fort Lauderdale" },
      { slug: "st-petersburg", name: "St. Petersburg" },
      { slug: "hialeah", name: "Hialeah" },
      { slug: "tallahassee", name: "Tallahassee" },
      { slug: "cape-coral", name: "Cape Coral" },
    ],
  },
  {
    slug: "georgia",
    name: "Georgia",
    abbr: "GA",
    cities: [
      { slug: "atlanta", name: "Atlanta" },
      { slug: "savannah", name: "Savannah" },
      { slug: "augusta", name: "Augusta" },
      { slug: "columbus", name: "Columbus" },
      { slug: "macon", name: "Macon" },
    ],
  },
  {
    slug: "illinois",
    name: "Illinois",
    abbr: "IL",
    cities: [
      { slug: "chicago", name: "Chicago" },
      { slug: "aurora", name: "Aurora" },
      { slug: "naperville", name: "Naperville" },
      { slug: "rockford", name: "Rockford" },
      { slug: "springfield", name: "Springfield" },
    ],
  },
  {
    slug: "massachusetts",
    name: "Massachusetts",
    abbr: "MA",
    cities: [
      { slug: "boston", name: "Boston" },
      { slug: "worcester", name: "Worcester" },
      { slug: "springfield", name: "Springfield" },
      { slug: "cambridge", name: "Cambridge" },
      { slug: "lowell", name: "Lowell" },
    ],
  },
  {
    slug: "michigan",
    name: "Michigan",
    abbr: "MI",
    cities: [
      { slug: "detroit", name: "Detroit" },
      { slug: "grand-rapids", name: "Grand Rapids" },
      { slug: "ann-arbor", name: "Ann Arbor" },
      { slug: "lansing", name: "Lansing" },
      { slug: "flint", name: "Flint" },
    ],
  },
  {
    slug: "nevada",
    name: "Nevada",
    abbr: "NV",
    cities: [
      { slug: "las-vegas", name: "Las Vegas" },
      { slug: "henderson", name: "Henderson" },
      { slug: "reno", name: "Reno" },
      { slug: "north-las-vegas", name: "North Las Vegas" },
      { slug: "sparks", name: "Sparks" },
    ],
  },
  {
    slug: "new-jersey",
    name: "New Jersey",
    abbr: "NJ",
    cities: [
      { slug: "newark", name: "Newark" },
      { slug: "jersey-city", name: "Jersey City" },
      { slug: "paterson", name: "Paterson" },
      { slug: "elizabeth", name: "Elizabeth" },
      { slug: "trenton", name: "Trenton" },
    ],
  },
  {
    slug: "new-york",
    name: "New York",
    abbr: "NY",
    cities: [
      { slug: "new-york-city", name: "New York City" },
      { slug: "buffalo", name: "Buffalo" },
      { slug: "rochester", name: "Rochester" },
      { slug: "albany", name: "Albany" },
      { slug: "syracuse", name: "Syracuse" },
      { slug: "yonkers", name: "Yonkers" },
    ],
  },
  {
    slug: "north-carolina",
    name: "North Carolina",
    abbr: "NC",
    cities: [
      { slug: "charlotte", name: "Charlotte" },
      { slug: "raleigh", name: "Raleigh" },
      { slug: "greensboro", name: "Greensboro" },
      { slug: "durham", name: "Durham" },
      { slug: "winston-salem", name: "Winston-Salem" },
    ],
  },
  {
    slug: "ohio",
    name: "Ohio",
    abbr: "OH",
    cities: [
      { slug: "columbus", name: "Columbus" },
      { slug: "cleveland", name: "Cleveland" },
      { slug: "cincinnati", name: "Cincinnati" },
      { slug: "toledo", name: "Toledo" },
      { slug: "akron", name: "Akron" },
    ],
  },
  {
    slug: "pennsylvania",
    name: "Pennsylvania",
    abbr: "PA",
    cities: [
      { slug: "philadelphia", name: "Philadelphia" },
      { slug: "pittsburgh", name: "Pittsburgh" },
      { slug: "allentown", name: "Allentown" },
      { slug: "erie", name: "Erie" },
      { slug: "reading", name: "Reading" },
    ],
  },
  {
    slug: "texas",
    name: "Texas",
    abbr: "TX",
    cities: [
      { slug: "houston", name: "Houston" },
      { slug: "san-antonio", name: "San Antonio" },
      { slug: "dallas", name: "Dallas" },
      { slug: "austin", name: "Austin" },
      { slug: "fort-worth", name: "Fort Worth" },
      { slug: "el-paso", name: "El Paso" },
      { slug: "arlington", name: "Arlington" },
      { slug: "plano", name: "Plano" },
      { slug: "irving", name: "Irving" },
    ],
  },
  {
    slug: "virginia",
    name: "Virginia",
    abbr: "VA",
    cities: [
      { slug: "virginia-beach", name: "Virginia Beach" },
      { slug: "norfolk", name: "Norfolk" },
      { slug: "chesapeake", name: "Chesapeake" },
      { slug: "richmond", name: "Richmond" },
      { slug: "newport-news", name: "Newport News" },
      { slug: "alexandria", name: "Alexandria" },
    ],
  },
  {
    slug: "washington",
    name: "Washington",
    abbr: "WA",
    cities: [
      { slug: "seattle", name: "Seattle" },
      { slug: "spokane", name: "Spokane" },
      { slug: "tacoma", name: "Tacoma" },
      { slug: "vancouver", name: "Vancouver" },
      { slug: "bellevue", name: "Bellevue" },
    ],
  },
];

export function getStateBySlug(slug: string): State | undefined {
  return states.find((s) => s.slug === slug);
}

export function getCityBySlug(stateSlug: string, citySlug: string): City | undefined {
  const state = getStateBySlug(stateSlug);
  return state?.cities.find((c) => c.slug === citySlug);
}

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export function getAllStateParams(): { state: string }[] {
  return states.map((s) => ({ state: s.slug }));
}

export function getAllCityParams(): { state: string; city: string }[] {
  const params: { state: string; city: string }[] = [];
  for (const state of states) {
    for (const city of state.cities) {
      params.push({ state: state.slug, city: city.slug });
    }
  }
  return params;
}

export function generateLocalContent(
  service: Service,
  state: State,
  city?: City
): {
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  localBenefits: string[];
} {
  const location = city ? `${city.name}, ${state.abbr}` : state.name;
  const locationLower = city ? `${city.name}` : state.name;

  return {
    title: `${service.name} in ${location}`,
    metaTitle: `${service.name} in ${location} | Free Quotes | Wellness Blueprint`,
    metaDescription: `Looking for ${service.name.toLowerCase()} in ${location}? Get free quotes from verified local professionals. No obligation, fast response. Start saving today!`,
    intro: `Are you searching for trusted ${service.name.toLowerCase()} services in ${location}? Wellness Blueprint connects ${locationLower} residents with verified professionals who understand local needs and can provide personalized solutions. Get your free, no-obligation quote today and take the first step toward ${service.category === "debt" ? "financial freedom" : "improving your home"}.`,
    localBenefits: [
      `Verified ${locationLower} professionals`,
      `Understanding of ${state.name} regulations`,
      `Competitive local pricing`,
      `Fast response times`,
      `${state.name}-specific programs and incentives`,
    ],
  };
}
