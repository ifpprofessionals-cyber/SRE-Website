export interface RecruiterItem {
  id: string;
  name: string;
  category: string;
  rolesHired: string;
  location: string;
  badge: string;
  description: string;
  logoUrl?: string;
  logoText?: string;
}

export const FALLBACK_RECRUITERS: RecruiterItem[] = [
  {
    id: 'recruiter-1',
    name: "Commercial Fitness Chains",
    category: "COMMERCIAL GYM CHAINS",
    rolesHired: "Personal Trainer (CPT), General Floor Trainer, Fitness Consultant",
    location: "Pan-India (West Bengal, Odisha, Maharashtra, NCR)",
    badge: "ACTIVE HIRING PARTNERS",
    description: "Leading national fitness chains that regularly recruit SRE certified personal trainers for floor coaching, client transformation programs, and fitness assessments.",
    logoText: "GYM"
  },
  {
    id: 'recruiter-2',
    name: "Strength & Conditioning Facilities",
    category: "ATHLETIC PERFORMANCE",
    rolesHired: "Strength & Conditioning Coach, Performance Trainer, Assistant S&C Coach",
    location: "Major Metros & Regional Athletic Hubs",
    badge: "PERFORMANCE CAREERS",
    description: "High-performance sports academies and specialized training facilities seeking coaches skilled in movement screening, periodization, and athletic development.",
    logoText: "S&C"
  },
  {
    id: 'recruiter-3',
    name: "Boutique Personal Training Studios",
    category: "SPECIALIST FITNESS STUDIOS",
    rolesHired: "Personal Fitness Coach, Functional Movement Specialist, 1-on-1 Coach",
    location: "Tier 1 & Tier 2 Cities",
    badge: "PREMIUM STUDIO ROLES",
    description: "Private and boutique studios offering premium personalized training, functional strength, and specialized movement coaching opportunities.",
    logoText: "PTS"
  },
  {
    id: 'recruiter-4',
    name: "Sports Academies & Athletic Clubs",
    category: "SPORTS PERFORMANCE",
    rolesHired: "Physical Preparation Coach, Youth Fitness Coach, Assistant Trainer",
    location: "Regional Sports Facilities",
    badge: "SPORTS PLACEMENTS",
    description: "Athletic academies and sports clubs seeking coaches with strong grounding in exercise physiology, youth athletic development, and workload monitoring.",
    logoText: "SPT"
  },
  {
    id: 'recruiter-5',
    name: "Corporate & Hospitality Wellness Centres",
    category: "CORPORATE & LIFESTYLE",
    rolesHired: "Corporate Fitness Trainer, Wellness Consultant, Health Coach",
    location: "Pan-India Metros",
    badge: "WELLNESS CAREERS",
    description: "Corporate wellness programs, premium hotels, and executive fitness centers looking for certified trainers with strong professional communication skills.",
    logoText: "WEL"
  },
  {
    id: 'recruiter-6',
    name: "Independent Fitness & Rehab Clinics",
    category: "CORRECTIVE & MEDICAL FITNESS",
    rolesHired: "Corrective Exercise Specialist, Post-Rehab Fitness Trainer",
    location: "Specialist Clinics & Private Practice",
    badge: "SPECIALIST ROLES",
    description: "Collaborative setups alongside physical therapists and wellness doctors seeking coaches who understand biomechanics and exercise modification.",
    logoText: "REH"
  }
];

// Published Google Sheet CSV URL for Placements & Hiring Recruiters
export const RECRUITERS_SHEET_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vT917BT4WdBz-xtQCNg2Tu4_SQqVv6w0KFFSzg3A-R2yYtPIzG-t4JoOqjwr9kl3TKFD8lOCAr0S0iS/pub?gid=1521523688&single=true&output=csv';

/**
 * Lightweight CSV parser for parsing Google Sheet rows for Placements & Recruiters
 */
export function parseRecruitersCSV(csvText: string): RecruiterItem[] {
  const lines = csvText.split(/\r?\n/).filter(line => line.trim().length > 0);
  if (lines.length <= 1) return [];

  // Parse header
  const headers = parseCSVLine(lines[0]).map(h => h.trim().toLowerCase());
  const recruiters: RecruiterItem[] = [];

  for (let i = 1; i < lines.length; i++) {
    const row = parseCSVLine(lines[i]);
    if (row.length === 0 || !row[0]) continue;

    const rowObj: Record<string, string> = {};
    headers.forEach((header, index) => {
      rowObj[header] = row[index] || '';
    });

    const name = rowObj['company'] || rowObj['company name'] || rowObj['recruiter'] || rowObj['recruiter name'] || rowObj['name'] || '';
    if (!name) continue;

    const category = (rowObj['category'] || rowObj['type'] || rowObj['sector'] || 'FITNESS RECRUITER').toUpperCase();
    const rolesHired = rowObj['roles hired'] || rowObj['roles'] || rowObj['roles recruited'] || rowObj['positions'] || 'Personal Trainer (CPT), Fitness Coach';
    const location = rowObj['location'] || rowObj['presence'] || rowObj['city'] || rowObj['region'] || 'Pan-India';
    const badge = (rowObj['badge'] || rowObj['status'] || rowObj['hiring status'] || 'HIRING PARTNER').toUpperCase();
    const description = rowObj['description'] || rowObj['about'] || rowObj['hiring note'] || rowObj['details'] || 'Recruiting SRE Academy certified fitness professionals and personal trainers.';
    const logoUrl = rowObj['logo url'] || rowObj['logo'] || rowObj['image'] || rowObj['image url'] || '';
    
    // Auto-generate monogram if no logo URL
    const logoText = name
      .split(' ')
      .slice(0, 2)
      .map(w => w[0])
      .join('')
      .toUpperCase() || 'SRE';

    recruiters.push({
      id: `recruiter-${i}`,
      name,
      category,
      rolesHired,
      location,
      badge,
      description,
      logoUrl: logoUrl && logoUrl.startsWith('http') ? logoUrl : undefined,
      logoText
    });
  }

  return recruiters;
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
