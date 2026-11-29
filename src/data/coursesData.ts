export interface Course {
  id: string;
  title: string;
  category: 'personal-training' | 'nutrition' | 'strength' | 'special-populations';
  categoryLabel: string;
  badge: string;
  duration: string;
  mode: string;
  assessment: string;
  description: string;
  syllabus: string[];
  prerequisites?: string;
  outcomes?: string[];
  price?: string;
  emi?: string;
  popular?: boolean;
  status: 'active' | 'coming-soon';
  languages?: string[];
  batchStatus?: string;
}

export const COURSES_DATA: Course[] = [
  {
    id: 'cpt-course',
    title: 'Certified Personal Trainer (CPT)',
    category: 'personal-training',
    categoryLabel: 'PERSONAL TRAINING',
    badge: 'ACTIVE ADMISSIONS • 4 LANGUAGES',
    status: 'active',
    languages: ['English', 'Hindi (हिंदी)', 'Marathi (मराठी)', 'Hinglish'],
    batchStatus: 'Live Admissions Open',
    duration: '4 Months (Theory + Practical Labs)',
    mode: 'Hybrid (Classroom Labs + Online)',
    assessment: 'Practical Floor Assessment & Theory Exam',
    description: 'Build a strong foundation in personal training, exercise science, and client coaching. Available across 4 languages: English, Hindi, Marathi, and Hinglish. Learn how anatomy, exercise physiology, fitness assessment, and training principles inform safe and effective exercise programming.',
    syllabus: [
      'Functional Anatomy & Exercise Physiology',
      'Fitness Assessment & Goal Setting',
      'Resistance Training & Exercise Technique',
      'Training Program Design & Progression',
      'Client Communication & Professional Practice'
    ],
    prerequisites: 'Open to aspiring and practicing fitness professionals (No prior degree required)',
    outcomes: [
      'Foundational exercise science and biomechanics literacy',
      'Safe exercise progression and programming principles',
      'Client assessment and coaching communication skills',
      'Study materials & lectures accessible in English, Hindi, Marathi, or Hinglish'
    ],
    price: 'Flexible Installment Options',
    emi: 'Token fee + 3-5 installments over 3-4 months',
    popular: true
  },
  {
    id: 'sports-nutrition',
    title: 'Sports Nutrition & Performance',
    category: 'nutrition',
    categoryLabel: 'SPORTS NUTRITION',
    badge: 'COMING SOON',
    status: 'coming-soon',
    batchStatus: 'Pre-Registrations Open',
    duration: 'Refer to upcoming course schedule',
    mode: 'Interactive Online Masterclasses',
    assessment: 'Case Studies & Nutritional Planning Project',
    description: 'Understand how nutrition supports training, recovery, and physical performance. Explore energy balance, macronutrients, hydration, nutrient timing, and evidence-informed sports nutrition principles for active individuals and athletes.',
    syllabus: [
      'Energy Balance & Energy Requirements',
      'Macronutrients & Micronutrients',
      'Hydration & Electrolyte Balance',
      'Nutrition for Training & Recovery',
      'Sports Supplements: Evidence & Safety'
    ],
    prerequisites: 'Basic fitness knowledge or science background recommended',
    outcomes: [
      'Evidence-based nutritional principles for active individuals',
      'Nutrient timing and hydration strategies for exercise performance',
      'Critical evaluation of dietary claims and sports supplements'
    ],
    price: 'Launching Soon',
    emi: 'Pre-register for early batch access',
    popular: false
  },
  {
    id: 'strength-conditioning',
    title: 'Strength & Conditioning Specialist',
    category: 'strength',
    categoryLabel: 'STRENGTH & CONDITIONING',
    badge: 'COMING SOON',
    status: 'coming-soon',
    batchStatus: 'Pre-Registrations Open',
    duration: 'Refer to upcoming course schedule',
    mode: 'Practical Performance Hubs + Online Modules',
    assessment: 'Athletic Periodization & Movement Testing',
    description: 'Learn to develop structured training programs that build strength, power, muscular endurance, and physical preparedness. Understand how training variables, exercise selection, progression, and recovery contribute to performance development.',
    syllabus: [
      'Principles of Strength & Conditioning',
      'Resistance Training Methods',
      'Power Development & Plyometric Training',
      'Program Design & Periodization',
      'Recovery, Monitoring & Performance Assessment'
    ],
    prerequisites: 'CPT qualification or foundational background in fitness coaching',
    outcomes: [
      'Evidence-informed athletic periodization and loading schemes',
      'Power, plyometric, and speed progression methodology',
      'Athlete monitoring and workload management principles'
    ],
    price: 'Launching Soon',
    emi: 'Pre-register for early batch access',
    popular: false
  },
  {
    id: 'corrective-exercise',
    title: 'Corrective Exercise & Movement Fundamentals',
    category: 'special-populations',
    categoryLabel: 'CORRECTIVE EXERCISE',
    badge: 'COMING SOON',
    status: 'coming-soon',
    batchStatus: 'Pre-Registrations Open',
    duration: 'Refer to upcoming course schedule',
    mode: 'Practical Movement Labs + Clinical Case Studies',
    assessment: 'Movement Screen & Corrective Strategy Exam',
    description: 'Develop a deeper understanding of movement quality, mobility, exercise technique, and common movement limitations. Learn how to adapt exercise selection and training progressions within the scope of fitness practice.',
    syllabus: [
      'Functional Anatomy & Movement Patterns',
      'Mobility, Stability & Motor Control',
      'Movement Observation & Exercise Technique',
      'Exercise Modification & Regression',
      'Scope of Practice, Safety & Referral'
    ],
    prerequisites: 'Valid fitness trainer credential or coaching experience',
    outcomes: [
      'Movement observation and technique optimization',
      'Individualized exercise regression and modification strategies',
      'Clear boundaries regarding professional scope and clinical referral'
    ],
    price: 'Launching Soon',
    emi: 'Pre-register for early batch access',
    popular: false
  },
  {
    id: 'applied-biomechanics',
    title: 'Applied Biomechanics for Fitness Professionals',
    category: 'personal-training',
    categoryLabel: 'EXERCISE BIOMECHANICS',
    badge: 'COMING SOON',
    status: 'coming-soon',
    batchStatus: 'Pre-Registrations Open',
    duration: 'Refer to upcoming course schedule',
    mode: 'Lab-Based Interactive Analytics',
    assessment: 'Biomechanical Lift Breakdown Project',
    description: 'Explore how joints, muscles, external forces, and movement patterns interact during exercise. Apply biomechanical principles to understand exercise technique, movement efficiency, loading strategies, and training adaptations.',
    syllabus: [
      'Fundamentals of Human Biomechanics',
      'Joint Mechanics & Movement Analysis',
      'Resistance Training Biomechanics',
      'Exercise Technique & Loading Variables',
      'Practical Applications in Program Design'
    ],
    prerequisites: 'Open to fitness professionals and enthusiasts',
    outcomes: [
      'Deconstruction of joint forces and anatomical lever systems',
      'Customization of compound lifts to individual bone morphology',
      'Application of physics and kinesiology to exercise prescription'
    ],
    price: 'Launching Soon',
    emi: 'Pre-register for early batch access',
    popular: false
  },
  {
    id: 'youth-athletic-development',
    title: 'Youth & Long-Term Athletic Development',
    category: 'strength',
    categoryLabel: 'ATHLETIC DEVELOPMENT',
    badge: 'COMING SOON',
    status: 'coming-soon',
    batchStatus: 'Pre-Registrations Open',
    duration: 'Refer to upcoming course schedule',
    mode: 'Youth Coaching Workshops + Online Modules',
    assessment: 'Age-Appropriate Curriculum Planning',
    description: 'Understand how physical preparation can be planned around growth, maturation, training experience, and sport-specific demands. Explore age-appropriate training principles that support movement skills, physical literacy, and long-term athletic development.',
    syllabus: [
      'Growth, Maturation & Physical Development',
      'Fundamental Movement Skills',
      'Youth Strength & Conditioning Principles',
      'Training Progression & Workload Management',
      'Long-Term Athlete Development Planning'
    ],
    prerequisites: 'Open to coaches, physical education educators, and trainers',
    outcomes: [
      'Understanding growth and maturation stages in young athletes',
      'Design of age-appropriate movement literacy and conditioning programs',
      'Injury risk mitigation and workload management for youth sports'
    ],
    price: 'Launching Soon',
    emi: 'Pre-register for early batch access',
    popular: false
  }
];

// Published Google Sheet CSV URL for Courses & Programs
export const COURSES_SHEET_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vT917BT4WdBz-xtQCNg2Tu4_SQqVv6w0KFFSzg3A-R2yYtPIzG-t4JoOqjwr9kl3TKFD8lOCAr0S0iS/pub?gid=94770895&single=true&output=csv';

/**
 * Lightweight CSV parser for parsing Google Sheet rows for Courses
 */
export function parseCoursesCSV(csvText: string): Course[] {
  const lines = csvText.split(/\r?\n/).filter(line => line.trim().length > 0);
  if (lines.length <= 1) return [];

  // Parse header
  const headers = parseCSVLine(lines[0]).map(h => h.trim().toLowerCase());
  const courses: Course[] = [];

  for (let i = 1; i < lines.length; i++) {
    const row = parseCSVLine(lines[i]);
    if (row.length === 0 || !row[0]) continue;

    const rowObj: Record<string, string> = {};
    headers.forEach((header, index) => {
      rowObj[header] = row[index] || '';
    });

    const title = rowObj['course title'] || rowObj['title'] || rowObj['name'] || rowObj['course'] || '';
    if (!title) continue;

    // Parse status
    const statusRaw = (rowObj['status'] || '').toLowerCase();
    const status: Course['status'] = (statusRaw.includes('active') || statusRaw.includes('open') || statusRaw.includes('live')) 
      ? 'active' 
      : 'coming-soon';

    // Parse category
    const catRaw = (rowObj['category'] || '').toLowerCase();
    let category: Course['category'] = 'personal-training';
    let categoryLabel = 'PERSONAL TRAINING';

    if (catRaw.includes('nutrition') || catRaw.includes('diet')) {
      category = 'nutrition';
      categoryLabel = 'SPORTS NUTRITION';
    } else if (catRaw.includes('strength') || catRaw.includes('conditioning') || catRaw.includes('s&c') || catRaw.includes('athletic')) {
      category = 'strength';
      categoryLabel = 'STRENGTH & CONDITIONING';
    } else if (catRaw.includes('corrective') || catRaw.includes('biomechanic') || catRaw.includes('rehab') || catRaw.includes('special')) {
      category = 'special-populations';
      categoryLabel = 'CORRECTIVE EXERCISE';
    }

    // Parse languages
    const langRaw = rowObj['languages'] || rowObj['language'] || '';
    let languages: string[] = ['English', 'Hindi (हिंदी)', 'Marathi (मराठी)', 'Hinglish'];
    if (langRaw.includes(',')) {
      languages = langRaw.split(',').map(l => l.trim()).filter(Boolean);
    } else if (langRaw.trim()) {
      languages = [langRaw.trim()];
    }

    // Parse badge
    const badge = rowObj['badge'] || (
      status === 'active' 
        ? `ACTIVE ADMISSIONS • ${languages.length} LANGUAGES` 
        : 'COMING SOON'
    );

    // Parse duration & mode
    const duration = rowObj['duration'] || (status === 'active' ? '4 Months (Theory + Practical Labs)' : 'Refer to upcoming course schedule');
    const mode = rowObj['study mode'] || rowObj['mode'] || 'Hybrid (Classroom Labs + Online)';
    const assessment = rowObj['assessment'] || 'Practical Floor Assessment & Theory Exam';

    // Parse description
    const description = rowObj['description'] || rowObj['overview'] || rowObj['about'] || 'Build evidence-informed fitness coaching literacy and practical application skills through structured curriculum.';

    // Parse syllabus
    const rawSyllabus = rowObj['syllabus topics'] || rowObj['syllabus'] || rowObj['curriculum'] || '';
    let syllabus: string[] = [];
    if (rawSyllabus.includes('|')) {
      syllabus = rawSyllabus.split('|').map(s => s.trim()).filter(Boolean);
    } else if (rawSyllabus.includes('\n')) {
      syllabus = rawSyllabus.split('\n').map(s => s.trim()).filter(Boolean);
    } else if (rawSyllabus.includes(',')) {
      syllabus = rawSyllabus.split(',').map(s => s.trim()).filter(Boolean);
    } else if (rawSyllabus.trim()) {
      syllabus = [rawSyllabus.trim()];
    }
    if (syllabus.length === 0) {
      syllabus = [
        'Functional Anatomy & Exercise Physiology',
        'Fitness Assessment & Goal Setting',
        'Resistance Training & Exercise Technique',
        'Training Program Design & Progression',
        'Client Communication & Professional Practice'
      ];
    }

    // Parse outcomes
    const rawOutcomes = rowObj['key outcomes'] || rowObj['outcomes'] || rowObj['learning outcomes'] || '';
    let outcomes: string[] | undefined = undefined;
    if (rawOutcomes.includes('|')) {
      outcomes = rawOutcomes.split('|').map(o => o.trim()).filter(Boolean);
    } else if (rawOutcomes.includes('\n')) {
      outcomes = rawOutcomes.split('\n').map(o => o.trim()).filter(Boolean);
    } else if (rawOutcomes.includes(',')) {
      outcomes = rawOutcomes.split(',').map(o => o.trim()).filter(Boolean);
    } else if (rawOutcomes.trim()) {
      outcomes = [rawOutcomes.trim()];
    }

    const prerequisites = rowObj['prerequisites'] || rowObj['eligibility'] || 'Open to aspiring and practicing fitness professionals (No prior degree required)';
    const price = rowObj['fee / installment info'] || rowObj['fee'] || rowObj['price'] || (status === 'active' ? 'Flexible Installment Options' : 'Launching Soon');
    const emi = rowObj['installment / emi plan'] || rowObj['emi'] || (status === 'active' ? 'Token fee + 3-5 installments over 3-4 months' : 'Pre-register for early batch access');
    
    const popularRaw = (rowObj['popular / featured'] || rowObj['popular'] || '').toLowerCase();
    const popular = popularRaw === 'yes' || popularRaw === 'true' || popularRaw === '1';

    const batchStatus = rowObj['batch status'] || rowObj['batch'] || (status === 'active' ? 'Live Admissions Open' : 'Pre-Registrations Open');

    courses.push({
      id: `course-${i}`,
      title,
      category,
      categoryLabel,
      badge,
      duration,
      mode,
      assessment,
      description,
      syllabus,
      prerequisites,
      outcomes,
      price,
      emi,
      popular,
      status,
      languages,
      batchStatus
    });
  }

  return courses;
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
