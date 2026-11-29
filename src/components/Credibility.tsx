import React, { useState, useEffect } from 'react';
import { 
  Building, 
  Briefcase, 
  CheckCircle2, 
  ExternalLink,
  ShieldCheck,
  Award,
  MapPin,
  ArrowRight
} from 'lucide-react';
import { AnimateOnScroll } from './AnimateOnScroll';
import { Card3D } from './Card3D';
import { 
  FALLBACK_RECRUITERS, 
  RECRUITERS_SHEET_CSV_URL, 
  parseRecruitersCSV, 
  type RecruiterItem 
} from '../data/recruitersData';
import { 
  FALLBACK_AFFILIATIONS, 
  AFFILIATIONS_SHEET_CSV_URL, 
  parseAffiliationsCSV, 
  type AffiliationItem 
} from '../data/affiliationsData';

export const Credibility: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'affiliations' | 'placements-recruiters'>('affiliations');
  const [recruitersList, setRecruitersList] = useState<RecruiterItem[]>(FALLBACK_RECRUITERS);
  const [affiliationsList, setAffiliationsList] = useState<AffiliationItem[]>(FALLBACK_AFFILIATIONS);

  // Sync Placements & Hiring Recruiters live from Google Sheets
  useEffect(() => {
    if (!RECRUITERS_SHEET_CSV_URL) return;

    fetch(RECRUITERS_SHEET_CSV_URL)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch recruiters CSV');
        return res.text();
      })
      .then((csvText) => {
        const parsed = parseRecruitersCSV(csvText);
        if (parsed.length > 0) {
          setRecruitersList(parsed);
        }
      })
      .catch((err) => {
        console.warn('Using default recruiters list:', err);
      });
  }, []);

  // Sync Institutional Affiliations live from Google Sheets
  useEffect(() => {
    if (!AFFILIATIONS_SHEET_CSV_URL) return;

    fetch(AFFILIATIONS_SHEET_CSV_URL)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch affiliations CSV');
        return res.text();
      })
      .then((csvText) => {
        const parsed = parseAffiliationsCSV(csvText);
        if (parsed.length > 0) {
          setAffiliationsList(parsed);
        }
      })
      .catch((err) => {
        console.warn('Using default affiliations list:', err);
      });
  }, []);

  return (
    <section id="credibility" className="py-24 relative border-t border-slate-800/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <AnimateOnScroll animation="fly-in-up" className="text-center max-w-3xl mx-auto mb-14 p-6 sm:p-8 rounded-3xl bg-white/75 dark:bg-transparent backdrop-blur-md border border-white/80 dark:border-transparent shadow-xl dark:shadow-none transition-all">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel-3d text-blue-600 dark:text-blue-300 text-xs font-bold uppercase tracking-wider mb-4 shadow-md">
            <Award className="w-4 h-4 text-[#ef3838]" />
            CREDIBILITY • PROFESSIONAL NETWORK • CAREER DEVELOPMENT
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight font-heading drop-shadow-sm dark:drop-shadow-md">
            Institutional Credibility
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
            Explore the educational standards, practical learning opportunities, and industry connections that support the SRE Fitness Academy learning experience. Discover our affiliations, training partners, and career-related opportunities as you build your future in fitness.
          </p>
        </AnimateOnScroll>

        {/* 2-Part 3D Navigation Tab Bar */}
        <div className="flex justify-center mb-14">
          <div className="inline-flex p-2 rounded-3xl glass-panel-3d shadow-3d-floating max-w-full overflow-x-auto gap-2">
            <button
              onClick={() => setActiveTab('affiliations')}
              className={`flex items-center gap-2.5 px-6 sm:px-8 py-3.5 rounded-2xl text-xs sm:text-sm font-black transition-all whitespace-nowrap ${
                activeTab === 'affiliations'
                  ? 'btn-3d-red text-white'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800/50'
              }`}
            >
              <Building className="w-4 h-4" />
              <span>1. Institutional Affiliations</span>
            </button>
            <button
              onClick={() => setActiveTab('placements-recruiters')}
              className={`flex items-center gap-2.5 px-6 sm:px-8 py-3.5 rounded-2xl text-xs sm:text-sm font-black transition-all whitespace-nowrap ${
                activeTab === 'placements-recruiters'
                  ? 'btn-3d-blue text-white'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800/50'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>2. Placements & Hiring Recruiters</span>
            </button>
          </div>
        </div>

        {/* Tab 1: Affiliations */}
        {activeTab === 'affiliations' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 animate-fadeIn">
            {affiliationsList.map((item, idx) => (
              <AnimateOnScroll key={idx} animation="fly-in-up" delay={idx * 80}>
                <Card3D glowColor={idx % 2 === 0 ? 'red' : 'blue'} intensity={10} depth={20} className="p-8 rounded-3xl glass-panel-3d shadow-xl h-full flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <span className={`text-[11px] font-black px-3 py-1 rounded-full border shadow-sm ${item.badgeColor}`}>
                        {item.category}
                      </span>
                    </div>

                    <h4 className="text-xl font-black text-slate-900 dark:text-white font-heading">{item.name}</h4>
                    <p className="text-xs text-blue-600 dark:text-blue-400 font-bold mt-1.5">{item.subtitle}</p>
                    
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-4 font-medium">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-6 mt-6 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300 font-semibold tracking-wider text-[11px] uppercase">
                      <ShieldCheck className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
                      {item.footer}
                    </span>
                    <a href={item.linkUrl || "#courses"} className="text-blue-600 dark:text-blue-400 hover:text-blue-500 dark:hover:text-blue-300 font-bold flex items-center gap-1 transition-colors">
                      {item.linkText} <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </Card3D>
              </AnimateOnScroll>
            ))}
          </div>
        )}

        {/* Tab 2: Placements & Hiring Recruiters */}
        {activeTab === 'placements-recruiters' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="p-6 rounded-3xl glass-panel-3d text-center max-w-3xl mx-auto shadow-md">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-100 dark:bg-blue-950/80 text-blue-800 dark:text-blue-300 text-xs font-bold uppercase tracking-wider mb-2 border border-blue-200 dark:border-blue-800/60">
                <Briefcase className="w-3.5 h-3.5 text-[#ef3838]" />
                Industry Placements & Hiring Partners
              </span>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium leading-relaxed mt-2">
                Discover the leading fitness centres, health clubs, strength and conditioning facilities, and boutique studios that recruit certified trainers and coaches from SRE Fitness Academy.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recruitersList.map((recruiter, idx) => (
                <AnimateOnScroll key={recruiter.id || idx} animation="zoom-in" delay={idx * 70}>
                  <Card3D glowColor={idx % 2 === 0 ? 'blue' : 'red'} intensity={12} depth={20} className="p-7 rounded-3xl glass-panel-3d shadow-xl h-full flex flex-col justify-between group border border-slate-200/80 dark:border-slate-800">
                    <div>
                      {/* Top Bar with Logo / Badge */}
                      <div className="flex items-center justify-between gap-3 mb-4">
                        {recruiter.logoUrl ? (
                          <div className="w-14 h-14 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-2 flex items-center justify-center shadow-md overflow-hidden">
                            <img src={recruiter.logoUrl} alt={recruiter.name} className="w-full h-full object-contain" />
                          </div>
                        ) : (
                          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border border-slate-700 flex items-center justify-center text-white font-black text-sm tracking-tighter shadow-md">
                            {recruiter.logoText || 'SRE'}
                          </div>
                        )}

                        <span className="text-[10px] font-black text-blue-700 bg-blue-100 border border-blue-200 dark:text-blue-300 dark:bg-blue-950/80 dark:border-blue-800/60 px-3 py-1 rounded-full shadow-sm uppercase tracking-wider">
                          {recruiter.badge}
                        </span>
                      </div>

                      {/* Recruiter / Organization Name */}
                      <h4 className="text-lg font-black text-slate-900 dark:text-white font-heading group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {recruiter.name}
                      </h4>
                      
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-semibold mt-1">
                        <MapPin className="w-3.5 h-3.5 text-[#ef3838] shrink-0" />
                        <span>{recruiter.location}</span>
                      </div>

                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-3 leading-relaxed font-normal">
                        {recruiter.description}
                      </p>

                      {/* Roles Recruited Box */}
                      <div className="mt-4 p-3.5 rounded-2xl bg-slate-100 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800/90 shadow-inner">
                        <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block mb-1">
                          Roles Frequently Recruited:
                        </span>
                        <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-snug block">
                          {recruiter.rolesHired}
                        </span>
                      </div>
                    </div>

                    <div className="mt-5 pt-3 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between text-xs">
                      <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold uppercase tracking-wider text-[11px]">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Placement Partner
                      </span>
                      <a href="#contact" className="text-blue-600 dark:text-blue-400 hover:underline font-bold inline-flex items-center gap-1 text-xs">
                        Inquire <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
                  </Card3D>
                </AnimateOnScroll>
              ))}
            </div>

            {/* Connect for Placement Banner */}
            <div className="mt-8 p-7 sm:p-9 rounded-3xl glass-panel-3d border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl bg-gradient-to-r from-blue-100/50 via-white to-red-100/40 dark:from-blue-950/40 dark:via-slate-900/60 dark:to-red-950/30">
              <div className="max-w-2xl">
                <span className="text-[11px] font-bold text-blue-700 dark:text-blue-400 uppercase tracking-widest bg-blue-100 dark:bg-blue-950/90 px-3 py-1 rounded-lg border border-blue-200 dark:border-blue-800/80">
                  FOR GYMS, CLUBS & FITNESS EMPLOYERS
                </span>
                <h4 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white mt-3 font-heading">
                  Hire SRE Certified Fitness Professionals
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 font-normal leading-relaxed">
                  Are you a gym manager, health club owner, or athletic academy looking for qualified personal trainers, nutrition consultants, or strength coaches? SRE Fitness Academy partners directly with fitness businesses across India to connect them with assessed, certified talent.
                </p>
              </div>
              <a
                href="#contact"
                className="btn-3d-red px-6 py-3.5 rounded-2xl text-xs sm:text-sm font-black text-white whitespace-nowrap shadow-lg shrink-0"
              >
                Register as Hiring Partner
              </a>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
