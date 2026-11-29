export interface TeamMember {
  name: string;
  role: string;
  qualification: string;
  description: string;
  badgeColor?: string;
  image: string;
}

// Fallback seed team data in case Google Sheets is loading, offline, or empty
export const FALLBACK_TEAM_MEMBERS: TeamMember[] = [
  {
    name: "Dr. Rajiv Vardhan",
    role: "FITNESS SCIENCE & EDUCATION",
    qualification: "Ph.D., Exercise Physiology",
    description: "Supports learners in developing a strong understanding of exercise science, training principles, and evidence-informed fitness practice.",
    badgeColor: "text-[#ef3838]",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80"
  },
  {
    name: "Maithili Kulkarni",
    role: "STRENGTH & CONDITIONING",
    qualification: "CSCS | Strength & Conditioning Coach",
    description: "Helps learners understand strength development, exercise programming, movement quality, and the principles of athletic performance.",
    badgeColor: "text-[#2575dc]",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80"
  },
  {
    name: "Dr. Rohan Mehta",
    role: "EXERCISE PHYSIOLOGY & PERFORMANCE",
    qualification: "MBBS, Sports & Exercise Medicine",
    description: "Contributes knowledge of human physiology, physical adaptation, and the relationship between training, recovery, and performance.",
    badgeColor: "text-[#ef3838]",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80"
  },
  {
    name: "Kabir Sen",
    role: "SPORTS NUTRITION & BIOENERGETICS",
    qualification: "M.Sc., Sports Nutrition | CISSN",
    description: "Educates aspiring coaches on energy systems, nutrient timing, metabolic health, and performance hydration strategies.",
    badgeColor: "text-[#2575dc]",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"
  },
  {
    name: "Dr. Sneha Deshmukh",
    role: "BIOMECHANICS & CORRECTIVE EXERCISE",
    qualification: "MPT, Sports Physiotherapy",
    description: "Focuses on joint kinetics, functional movement analysis, injury risk mitigation, and postural assessment protocols.",
    badgeColor: "text-[#ef3838]",
    image: "https://images.unsplash.com/photo-1594824813572-8e392d4b9f2c?auto=format&fit=crop&w=600&q=80"
  },
  {
    name: "Arjun Verma",
    role: "ATHLETIC PERFORMANCE & S&C",
    qualification: "CSCS, PES | Performance Coach",
    description: "Specializes in multi-directional speed, plyometric force development, velocity-based training, and periodized programming.",
    badgeColor: "text-[#2575dc]",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80"
  }
];

// Published Google Sheet CSV URL for Tab 5: Meet Our Team
export const TEAM_SHEET_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vT917BT4WdBz-xtQCNg2Tu4_SQqVv6w0KFFSzg3A-R2yYtPIzG-t4JoOqjwr9kl3TKFD8lOCAr0S0iS/pub?gid=536278219&single=true&output=csv';

/**
 * Lightweight CSV parser for parsing Google Sheet rows for Meet Our Team
 */
export function parseTeamCSV(csvText: string): TeamMember[] {
  const lines = csvText.split(/\r?\n/).filter(line => line.trim().length > 0);
  if (lines.length <= 1) return [];

  // Parse header
  const headers = parseCSVLine(lines[0]).map(h => h.trim().toLowerCase());
  const members: TeamMember[] = [];

  const defaultPhotos = [
    'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1594824813572-8e392d4b9f2c?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=600&q=80'
  ];

  for (let i = 1; i < lines.length; i++) {
    const row = parseCSVLine(lines[i]);
    if (row.length === 0 || !row[0]) continue;

    const rowObj: Record<string, string> = {};
    headers.forEach((header, index) => {
      rowObj[header] = row[index] || '';
    });

    // Flexible key matching
    const name = rowObj['name'] || rowObj['full name'] || rowObj['member name'] || rowObj['educator name'] || rowObj['faculty name'] || '';
    if (!name) continue;

    const role = rowObj['role'] || rowObj['role / department'] || rowObj['department'] || rowObj['designation'] || rowObj['specialization'] || rowObj['title'] || 'FACULTY SPECIALIST';
    const qualification = rowObj['qualification'] || rowObj['qualifications'] || rowObj['degree'] || rowObj['credentials'] || 'Fitness Science Specialist';
    const description = rowObj['description'] || rowObj['description / bio'] || rowObj['bio'] || rowObj['about'] || rowObj['details'] || '';
    
    // Photo handling
    const rawPhoto = rowObj['photo'] || rowObj['photo url'] || rowObj['image'] || rowObj['image url'] || rowObj['avatar'] || '';
    const image = rawPhoto && rawPhoto.startsWith('http') ? rawPhoto : defaultPhotos[(i - 1) % defaultPhotos.length];

    // Alternating red/blue badges
    const badgeColor = (i - 1) % 2 === 0 ? 'text-[#ef3838]' : 'text-[#2575dc]';

    members.push({
      name,
      role: role.toUpperCase(),
      qualification,
      description,
      badgeColor,
      image
    });
  }

  return members;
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
