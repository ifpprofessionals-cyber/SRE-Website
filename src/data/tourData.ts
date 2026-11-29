export interface TourStation {
  id: string;
  tabLabel: string;
  badgeLabel: string;
  title: string;
  category: string;
  description: string;
  features: string[];
  specs: string;
  image: string;
  relevantCourses: string;
  hotspots?: { title: string; desc: string; top: string; left: string }[];
}

export const FALLBACK_STATIONS: TourStation[] = [
  {
    id: 'motion-lab',
    tabLabel: 'Biomechanics & Movement Analysis',
    badgeLabel: 'PRACTICAL LAB 01 • BIOMECHANICS & MOVEMENT',
    title: 'Understanding Human Movement & Exercise Technique',
    category: 'Biomechanics & Movement Analysis',
    description: 'Discover how joint mechanics, muscle actions, movement patterns, and external forces influence exercise technique and physical performance. Learn how biomechanical principles can help fitness professionals assess movement, understand loading strategies, and make informed exercise-programming decisions.',
    features: [
      'Functional Anatomy & Joint Mechanics Analysis',
      'Kinetic Chains & Movement Pattern Optimization',
      'Resistance Training Biomechanics & Lever Systems',
      'Video Motion Observation & Technique Breakdown'
    ],
    specs: 'Focus: Movement Mechanics & Exercise Form',
    image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=1200&q=80',
    relevantCourses: 'Personal Training (CPT) & Biomechanics',
    hotspots: [
      { title: 'Joint Mechanics', desc: 'Analyzing joint angles, moment arms, and force vectors during movement', top: '25%', left: '30%' },
      { title: 'Movement Patterns', desc: 'Assessing kinetic chains, posture, and multi-joint coordination', top: '70%', left: '55%' },
      { title: 'Exercise Technique', desc: 'Applying biomechanical principles to optimize exercise form and safety', top: '35%', left: '75%' }
    ]
  },
  {
    id: 'olympic-hall',
    tabLabel: 'Strength & Conditioning',
    badgeLabel: 'PRACTICAL LAB 02 • STRENGTH & CONDITIONING',
    title: 'Strength Training & Athletic Performance',
    category: 'Strength & Conditioning',
    description: 'Explore the principles behind effective strength training, power development, and athletic preparation. Understand exercise selection, loading, technique, progressive overload, and recovery, and learn how these factors contribute to structured training programs for different fitness and performance goals.',
    features: [
      'Olympic & Power Lifts Coaching Protocols',
      'Strength, Velocity & Plyometric Progressions',
      'Training Variables & Progressive Overload Architecture',
      'Fatigue Management & Workload Periodization'
    ],
    specs: 'Focus: Power, Strength & Progressive Overload',
    image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80',
    relevantCourses: 'Strength & Conditioning & CPT',
    hotspots: [
      { title: 'Exercise Setup', desc: 'Establishing optimal positioning, stance, and mechanical alignment', top: '65%', left: '35%' },
      { title: 'Loading Principles', desc: 'Managing resistance, velocity, and progressive overload strategies', top: '45%', left: '70%' }
    ]
  },
  {
    id: 'metabolic-cart',
    tabLabel: 'Exercise Physiology',
    badgeLabel: 'PRACTICAL LAB 03 • EXERCISE PHYSIOLOGY',
    title: 'Exercise Physiology & Cardiovascular Fitness',
    category: 'Exercise Physiology',
    description: 'Understand how the cardiovascular, respiratory, and muscular systems respond to physical activity. Explore aerobic and anaerobic energy systems, exercise intensity, fatigue, recovery, and the physiological principles that guide fitness assessment and training-program design.',
    features: [
      'Cardiovascular & Respiratory Dynamics During Exercise',
      'Aerobic vs Anaerobic Threshold Testing Concepts',
      'Heart Rate Zone Calibrations & Karvonen Formulas',
      'Metabolic Conditioning & Active Recovery Design'
    ],
    specs: 'Focus: Cardiorespiratory Testing & Energy Systems',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    relevantCourses: 'Sports Nutrition & Personal Training',
    hotspots: [
      { title: 'Cardiovascular Response', desc: 'Understanding heart rate, breathing dynamics, and physiological effort', top: '30%', left: '48%' },
      { title: 'Energy Systems', desc: 'Exploring aerobic and anaerobic pathways and fatigue management', top: '60%', left: '25%' }
    ]
  },
  {
    id: 'body-comp',
    tabLabel: 'Body Composition & Assessment',
    badgeLabel: 'PRACTICAL LAB 04 • ANTHROPOMETRIC ASSESSMENT',
    title: 'Body Composition & Anthropometric Assessment',
    category: 'Body Composition & Assessment',
    description: 'Learn how anthropometric measurements and body-composition methods can contribute to fitness assessment and progress monitoring. Explore the principles, appropriate use, and limitations of common assessment techniques while understanding why measurements should always be interpreted in context.',
    features: [
      'Skinfold Caliper & Multi-Site Anthropometric Measurement',
      'Bioelectrical Impedance & Lean Mass Tracking',
      'Measurement Reliability, Calibration & Client Baselines',
      'Translating Metrics into Actionable Fitness Roadmaps'
    ],
    specs: 'Focus: Anthropometric Screening & Progress Tracking',
    image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1200&q=80',
    relevantCourses: 'CPT, Sports Nutrition & Client Screening',
    hotspots: [
      { title: 'Measurement Methods', desc: 'Understanding body composition assessment principles and protocols', top: '50%', left: '60%' }
    ]
  }
];

// Published Google Sheet CSV URL for Tab 6: Lab Tour Gallery
export const TOUR_SHEET_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vT917BT4WdBz-xtQCNg2Tu4_SQqVv6w0KFFSzg3A-R2yYtPIzG-t4JoOqjwr9kl3TKFD8lOCAr0S0iS/pub?gid=1028864964&single=true&output=csv';

/**
 * Lightweight CSV parser for parsing Google Sheet rows for Lab Tour Gallery
 */
export function parseTourCSV(csvText: string): TourStation[] {
  const lines = csvText.split(/\r?\n/).filter(line => line.trim().length > 0);
  if (lines.length <= 1) return [];

  // Parse header
  const headers = parseCSVLine(lines[0]).map(h => h.trim().toLowerCase());
  const stations: TourStation[] = [];

  const defaultPhotos = [
    'https://images.unsplash.com/photo-1574680096145-d05b474e2155?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=1200&q=80'
  ];

  for (let i = 1; i < lines.length; i++) {
    const row = parseCSVLine(lines[i]);
    if (row.length === 0 || !row[0]) continue;

    const rowObj: Record<string, string> = {};
    headers.forEach((header, index) => {
      rowObj[header] = row[index] || '';
    });

    const title = rowObj['title'] || rowObj['station title'] || rowObj['gallery title'] || rowObj['name'] || '';
    if (!title) continue;

    const tabLabel = rowObj['tab label'] || rowObj['tablabel'] || rowObj['short title'] || rowObj['category'] || rowObj['station name'] || rowObj['station'] || title;
    const rawImage = rowObj['image url'] || rowObj['imageurl'] || rowObj['image'] || rowObj['photo url'] || rowObj['photo'] || rowObj['picture'] || '';
    const image = rawImage && rawImage.startsWith('http') ? rawImage : defaultPhotos[(i - 1) % defaultPhotos.length];
    
    const description = rowObj['description'] || rowObj['desc'] || rowObj['overview'] || rowObj['details'] || rowObj['bio'] || 'Hands-on practical fitness training, movement screening, and science-led practical education.';
    
    const rawFeatures = rowObj['key competencies'] || rowObj['competencies'] || rowObj['features'] || rowObj['key points'] || rowObj['learning outcomes'] || '';
    let features: string[] = [];
    if (rawFeatures.includes('|')) {
      features = rawFeatures.split('|').map(f => f.trim()).filter(Boolean);
    } else if (rawFeatures.includes(',')) {
      features = rawFeatures.split(',').map(f => f.trim()).filter(Boolean);
    } else if (rawFeatures.trim()) {
      features = [rawFeatures.trim()];
    }

    if (features.length === 0) {
      features = [
        'Hands-on Practical Movement Analysis',
        'Equipment Calibration & Technique Optimization',
        'Coaching Communication & Safety Protocols'
      ];
    }

    const specs = rowObj['focus area'] || rowObj['focusarea'] || rowObj['focus'] || rowObj['specs'] || `Focus: Practical Application & Technique`;
    const badgeNumber = i < 10 ? `0${i}` : `${i}`;
    const badgeLabel = rowObj['badge label'] || rowObj['badgelabel'] || rowObj['badge'] || `PRACTICAL LAB ${badgeNumber} • ${tabLabel.toUpperCase()}`;
    const relevantCourses = rowObj['relevant courses'] || rowObj['relevantcourses'] || rowObj['courses'] || rowObj['course'] || 'Certified Personal Trainer (CPT)';

    stations.push({
      id: `lab-station-${i}`,
      tabLabel,
      badgeLabel,
      title,
      category: tabLabel,
      description,
      features,
      specs,
      image,
      relevantCourses,
      hotspots: [
        { title: 'Technique Station', desc: 'Applying biomechanical principles and safe coaching form', top: '35%', left: '40%' },
        { title: 'Practical Assessment', desc: 'Observing movement mechanics and performance metrics', top: '65%', left: '65%' }
      ]
    });
  }

  return stations;
}

function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}
