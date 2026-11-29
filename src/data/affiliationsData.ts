export interface AffiliationItem {
  name: string;
  category: string;
  subtitle: string;
  description: string;
  footer: string;
  linkText: string;
  linkUrl?: string;
  badgeColor: string;
}

export const FALLBACK_AFFILIATIONS: AffiliationItem[] = [
  {
    name: "Fitness Education & Skill Development",
    category: "PROFESSIONAL EDUCATION",
    subtitle: "Building Industry-Relevant Competencies",
    description: "Develop foundational knowledge in exercise science, training methodology, fitness assessment, and professional coaching through structured learning designed to support your development in the fitness industry.",
    footer: "PROGRAM INFORMATION",
    linkText: "View Details",
    linkUrl: "#courses",
    badgeColor: "text-[#ef3838] border-red-500/40 bg-red-950/40"
  },
  {
    name: "Professional Standards & Recognition",
    category: "INDUSTRY STANDARDS",
    subtitle: "Understanding Professional Credentials",
    description: "Explore the qualifications, competency requirements, and professional standards relevant to your chosen career pathway. Recognition and eligibility depend on the specific qualification and applicable organization.",
    footer: "RECOGNITION DETAILS",
    linkText: "Learn More",
    linkUrl: "#courses",
    badgeColor: "text-blue-800 bg-blue-100 border-blue-200 dark:text-[#2575dc] dark:border-blue-500/40 dark:bg-blue-950/40"
  },
  {
    name: "Quality in Fitness Education",
    category: "LEARNING QUALITY",
    subtitle: "A Structured Learning Experience",
    description: "Our educational approach emphasizes organized course content, clear learning objectives, practical understanding, and a commitment to continuous improvement.",
    footer: "EDUCATIONAL APPROACH",
    linkText: "Explore Our Approach",
    linkUrl: "#courses",
    badgeColor: "text-emerald-800 bg-emerald-100 border-emerald-300 dark:text-emerald-400 dark:border-emerald-500/40 dark:bg-emerald-950/40"
  },
  {
    name: "Exercise Science & Sports Nutrition",
    category: "SCIENCE-BASED LEARNING",
    subtitle: "Knowledge for Informed Practice",
    description: "Build an understanding of exercise physiology, training adaptation, nutrition fundamentals, recovery, and performance while learning to apply evidence-informed principles responsibly.",
    footer: "CURRICULUM INFORMATION",
    linkText: "Explore Courses",
    linkUrl: "#courses",
    badgeColor: "text-amber-800 bg-amber-100 border-amber-300 dark:text-amber-400 dark:border-amber-500/40 dark:bg-amber-950/40"
  }
];

// Published Google Sheet CSV URL for Institutional Affiliations
export const AFFILIATIONS_SHEET_CSV_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vT917BT4WdBz-xtQCNg2Tu4_SQqVv6w0KFFSzg3A-R2yYtPIzG-t4JoOqjwr9kl3TKFD8lOCAr0S0iS/pub?gid=1346735662&single=true&output=csv';

const COLOR_PALETTES = [
  "text-[#ef3838] border-red-500/40 bg-red-950/40",
  "text-blue-800 bg-blue-100 border-blue-200 dark:text-[#2575dc] dark:border-blue-500/40 dark:bg-blue-950/40",
  "text-emerald-800 bg-emerald-100 border-emerald-300 dark:text-emerald-400 dark:border-emerald-500/40 dark:bg-emerald-950/40",
  "text-amber-800 bg-amber-100 border-amber-300 dark:text-amber-400 dark:border-amber-500/40 dark:bg-amber-950/40"
];

/**
 * Lightweight CSV parser for parsing Google Sheet rows for Institutional Affiliations
 */
export function parseAffiliationsCSV(csvText: string): AffiliationItem[] {
  const lines = csvText.split(/\r?\n/).filter(line => line.trim().length > 0);
  if (lines.length <= 1) return [];

  // Parse header
  const headers = parseCSVLine(lines[0]).map(h => h.trim().toLowerCase());
  const affiliations: AffiliationItem[] = [];

  for (let i = 1; i < lines.length; i++) {
    const row = parseCSVLine(lines[i]);
    if (row.length === 0 || !row[0]) continue;

    const rowObj: Record<string, string> = {};
    headers.forEach((header, index) => {
      rowObj[header] = row[index] || '';
    });

    const name = rowObj['affiliation name'] || rowObj['name'] || rowObj['organization name'] || rowObj['title'] || '';
    if (!name) continue;

    const category = (rowObj['category'] || rowObj['category / domain'] || rowObj['domain'] || 'PROFESSIONAL EDUCATION').toUpperCase();
    const subtitle = rowObj['subtitle'] || rowObj['tagline'] || 'Building Industry-Relevant Competencies';
    const description = rowObj['description'] || rowObj['details'] || rowObj['about'] || 'Structured curriculum adhering to rigorous exercise science and professional coaching competencies.';
    const footer = (rowObj['footer tag'] || rowObj['footer'] || rowObj['verification tag'] || 'PROGRAM INFORMATION').toUpperCase();
    const linkText = rowObj['link text'] || rowObj['action link text'] || 'Learn More';
    const linkUrl = rowObj['link url'] || rowObj['action link url'] || rowObj['url'] || '#courses';

    // Color resolution
    const colorRaw = (rowObj['color theme'] || rowObj['color'] || '').toLowerCase();
    let badgeColor = COLOR_PALETTES[(i - 1) % COLOR_PALETTES.length];
    if (colorRaw.includes('red')) badgeColor = COLOR_PALETTES[0];
    else if (colorRaw.includes('blue')) badgeColor = COLOR_PALETTES[1];
    else if (colorRaw.includes('green') || colorRaw.includes('emerald')) badgeColor = COLOR_PALETTES[2];
    else if (colorRaw.includes('amber') || colorRaw.includes('yellow') || colorRaw.includes('orange')) badgeColor = COLOR_PALETTES[3];

    affiliations.push({
      name,
      category,
      subtitle,
      description,
      footer,
      linkText,
      linkUrl,
      badgeColor
    });
  }

  return affiliations;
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
