import React, { useState } from 'react';
import { 
  Mail, 
  Phone, 
  Clock, 
  CheckCircle2, 
  Building, 
  PhoneCall,
  CreditCard,
  ShieldCheck,
  AlertCircle,
  Loader2
} from 'lucide-react';
import { AnimateOnScroll } from './AnimateOnScroll';
import { Card3D } from './Card3D';

interface ContactProps {
  selectedProgram: string;
}

export const Contact: React.FC<ContactProps> = ({ selectedProgram }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    program: selectedProgram || 'Certified Personal Trainer (CPT)',
    mode: 'Call Back Request',
    center: 'West Bengal',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Deployed Google Apps Script Web App for Tab 1: Counseling Leads
  const GOOGLE_APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxW-8xyLDVZlFZUChkH283jHChl6GgSoJgJkD3CgXV8HUMMKgq7MZJmMhIBJbrpcZG9/exec';

  // Sync if selectedProgram changes from props and normalize to dropdown options
  React.useEffect(() => {
    if (selectedProgram) {
      if (selectedProgram.includes('Certified Personal Trainer') || selectedProgram.includes('CPT')) {
        setFormData(prev => ({ ...prev, program: 'Certified Personal Trainer (CPT)' }));
      } else if (selectedProgram.includes('Sports Nutrition')) {
        setFormData(prev => ({ ...prev, program: 'Sports Nutrition & Performance (Coming Soon)' }));
      } else if (selectedProgram.includes('Strength & Conditioning')) {
        setFormData(prev => ({ ...prev, program: 'Strength & Conditioning Specialist (Coming Soon)' }));
      } else if (selectedProgram.includes('Corrective Exercise')) {
        setFormData(prev => ({ ...prev, program: 'Corrective Exercise & Movement Fundamentals (Coming Soon)' }));
      } else if (selectedProgram.includes('Biomechanics')) {
        setFormData(prev => ({ ...prev, program: 'Applied Biomechanics for Fitness Professionals (Coming Soon)' }));
      } else if (selectedProgram.includes('Youth')) {
        setFormData(prev => ({ ...prev, program: 'Youth & Long-Term Athletic Development (Coming Soon)' }));
      } else {
        setFormData(prev => ({ ...prev, program: selectedProgram }));
      }
    }
  }, [selectedProgram]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      if (GOOGLE_APPS_SCRIPT_URL) {
        await fetch(GOOGLE_APPS_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            name: formData.name,
            phone: formData.phone,
            email: formData.email,
            program: formData.program,
            mode: formData.mode,
            center: formData.center,
            message: formData.message
          })
        });
      }
    } catch (err) {
      console.warn('Form submission error:', err);
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
    }
  };

  const campuses = [
    {
      city: "Mumbai (Main Campus & Research Lab)",
      address: "SRE House, Level 4, Science & Sports Technology Hub, Bandra-Kurla Complex, Mumbai 400051",
      phone: "+91 (022) 4890-5500"
    },
    {
      city: "Bengaluru (Biomechanics Hub)",
      address: "High Performance Centre, 100ft Road, Indiranagar, Bengaluru 560038",
      phone: "+91 (080) 6120-7700"
    },
    {
      city: "Delhi NCR (Olympic S&C Facility)",
      address: "Institutional Area, Sector 44, Gurugram, Delhi NCR 122003",
      phone: "+91 (0124) 430-8800"
    }
  ];

  return (
    <section id="contact" className="py-24 bg-slate-100/60 dark:bg-[#070b16]/35 backdrop-blur-[2px] relative border-t border-slate-200 dark:border-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <AnimateOnScroll animation="fly-in-up" className="text-center max-w-3xl mx-auto mb-16 p-6 sm:p-8 rounded-3xl bg-white/75 dark:bg-transparent backdrop-blur-md border border-white/80 dark:border-transparent shadow-xl dark:shadow-none transition-all">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100 text-blue-800 border border-blue-200 dark:bg-blue-950/70 dark:border-blue-800/60 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Mail className="w-3.5 h-3.5 text-[#ef3838]" />
            Admissions & Academic Counsel
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight font-heading drop-shadow-sm dark:drop-shadow-md">
            Begin Your Professional Fitness Education
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-700 dark:text-slate-400 leading-relaxed font-normal">
            Speak directly with an Academic Advisor to discuss syllabus depth, lab scheduling, installment plans, and career placement trajectories.
          </p>
        </AnimateOnScroll>

        {/* 2-Column Grid: Inquiry Form (Left) & Campus Hubs (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Inquiry / Admission Form (7 cols) */}
          <AnimateOnScroll animation="swipe-in-left" delay={100} className="lg:col-span-7">
            <Card3D glowColor="dual" intensity={7} depth={20} className="rounded-3xl glass-panel-3d p-6 sm:p-10 shadow-3d-floating relative overflow-hidden">
              <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

              {submitted ? (
                <div className="py-12 text-center space-y-4 animate-fadeIn">
                  <div className="w-16 h-16 rounded-full bg-blue-500/20 border border-blue-400/40 text-[#2575dc] flex items-center justify-center mx-auto mb-2">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white font-heading">
                    Call Back Request Received!
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="text-blue-600 dark:text-blue-400 font-semibold">{formData.name}</span>. An Academic Program Advisor from <span className="text-slate-900 dark:text-white font-semibold">SRE Fitness Academy</span> will call you back shortly regarding{' '}
                    <span className="text-[#ef3838] font-semibold">{formData.program}</span> for <span className="text-blue-600 dark:text-blue-400 font-semibold">{formData.center}</span>.
                  </p>
                  <div className="pt-4">
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2.5 rounded-xl text-xs font-semibold bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 text-white transition-colors"
                    >
                      Submit Another Call Back Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="border-b border-slate-200 dark:border-slate-800/80 pb-4 mb-5">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white font-heading">
                      Call Back Form
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                      Leave your details below and an SRE academic advisor will call you back to assist with course details, batch schedules, and fee structures.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Full Legal Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Ayush Sharma"
                        className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. ayush@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Contact / WhatsApp Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                        Preferred Location *
                      </label>
                      <select
                        value={formData.center}
                        onChange={(e) => setFormData({ ...formData, center: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
                      >
                        <option value="West Bengal">West Bengal</option>
                        <option value="Odisha">Odisha</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      Program of Interest *
                    </label>
                    <select
                      value={formData.program}
                      onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
                    >
                      <optgroup label="Active Courses (Admissions Open)">
                        <option value="Certified Personal Trainer (CPT)">Certified Personal Trainer (CPT)</option>
                      </optgroup>
                      <optgroup label="Upcoming Courses (Coming Soon)">
                        <option value="Sports Nutrition & Performance (Coming Soon)">Sports Nutrition & Performance (Coming Soon)</option>
                        <option value="Strength & Conditioning Specialist (Coming Soon)">Strength & Conditioning Specialist (Coming Soon)</option>
                        <option value="Corrective Exercise & Movement Fundamentals (Coming Soon)">Corrective Exercise & Movement Fundamentals (Coming Soon)</option>
                        <option value="Applied Biomechanics for Fitness Professionals (Coming Soon)">Applied Biomechanics for Fitness Professionals (Coming Soon)</option>
                        <option value="Youth & Long-Term Athletic Development (Coming Soon)">Youth & Long-Term Athletic Development (Coming Soon)</option>
                      </optgroup>
                      <optgroup label="Other Options">
                        <option value="Others (General Inquiry / Multiple Courses)">Others (General Inquiry / Multiple Courses)</option>
                      </optgroup>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                      Reason for Callback / Inquiry Context (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us why you are requesting a callback, your questions regarding courses, EMI & fee structures, or specific guidance you need..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 transition-colors"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-3d-red w-full py-4 rounded-2xl text-sm font-black text-white flex items-center justify-center gap-2 tracking-wide shadow-lg disabled:opacity-75 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 text-white animate-spin" />
                        <span>Submitting Call Back Request...</span>
                      </>
                    ) : (
                      <>
                        <PhoneCall className="w-4 h-4 text-white" />
                        <span>Request a Call Back</span>
                      </>
                    )}
                  </button>

                  <div className="text-[11px] text-slate-600 dark:text-slate-400 text-center flex items-center justify-center gap-2 pt-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-500" />
                    <span>Your privacy is protected. No spam or aggressive sales calls.</span>
                  </div>
                </form>
              )}
            </Card3D>
          </AnimateOnScroll>

          {/* Direct Institutional Office Info & Regional Hubs (5 cols) */}
          <AnimateOnScroll animation="swipe-in-right" delay={150} className="lg:col-span-5 space-y-6">
            
            {/* Quick Contact Card */}
            <div className="p-6 rounded-3xl bg-white dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-md space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white font-heading flex items-center gap-2">
                <PhoneCall className="w-5 h-5 text-[#ef3838]" />
                Direct Registrar Desk
              </h3>

              <div className="space-y-3 text-xs sm:text-sm">
                <div className="flex items-start gap-3 text-slate-600 dark:text-slate-300">
                  <Phone className="w-4 h-4 text-[#2575dc] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white">Toll-Free Admissions Desk:</div>
                    <div className="text-slate-600 dark:text-slate-300 font-mono">+91 (022) 4890-5500</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">Student WhatsApp: +91 98200 45678</div>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-slate-600 dark:text-slate-300">
                  <Mail className="w-4 h-4 text-[#ef3838] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white">Official Registrar Inquiries:</div>
                    <a href="mailto:admissions@sreacademy.org" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">
                      admissions@sreacademy.org
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-slate-600 dark:text-slate-300">
                  <Clock className="w-4 h-4 text-[#2575dc] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-white">Advisory Office Hours:</div>
                    <div className="text-slate-600 dark:text-slate-300">Mon - Sat: 9:00 AM – 7:30 PM (IST)</div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">Sunday: Closed (Practical Exams Only)</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Campus Testing Hubs */}
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider px-1">
                Practical Training & Examination Hubs
              </h4>

              {campuses.map((camp, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-white dark:bg-[#090e1c] border border-slate-200 dark:border-slate-800/90 shadow-sm text-xs hover:border-blue-500/40 transition-colors"
                >
                  <div className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <Building className={`w-4 h-4 ${idx % 2 === 0 ? 'text-[#ef3838]' : 'text-[#2575dc]'}`} />
                    {camp.city}
                  </div>
                  <div className="text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                    {camp.address}
                  </div>
                  <div className="text-slate-500 dark:text-slate-400 font-mono mt-2 text-[11px]">
                    Direct: {camp.phone}
                  </div>
                </div>
              ))}
            </div>

          </AnimateOnScroll>

        </div>

        {/* Flexible Student Installment Policy */}
        <AnimateOnScroll animation="fly-in-up" delay={200} className="mt-16">
          <Card3D glowColor="dual" intensity={10} depth={20} className="rounded-3xl glass-panel-3d p-8 sm:p-12 shadow-2xl relative overflow-hidden border border-slate-200 dark:border-slate-800">
            {/* Background glowing ambient element */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-red-500/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="relative z-10">
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800/80 pb-6 mb-8">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 dark:bg-blue-950/70 dark:border-blue-800/60 dark:text-blue-400 border border-blue-200 text-xs font-bold uppercase tracking-wider mb-2">
                    <CreditCard className="w-3.5 h-3.5 text-[#ef3838]" />
                    FLEXIBLE TUITION & ADMISSION POLICY
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white font-heading">
                    Flexible Student Installment Plan
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-2xl font-normal">
                    We believe financial constraints should never stand in the way of high-quality fitness education. SRE provides structured, interest-free installment options directly from the academy.
                  </p>
                </div>

                <div className="shrink-0 flex items-center gap-2 bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/80 px-4 py-2.5 rounded-2xl shadow-sm">
                  <ShieldCheck className="w-5 h-5 text-emerald-500 dark:text-emerald-400 shrink-0" />
                  <div className="text-left">
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold uppercase">Payment Mode</div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">Direct Academy Installments</div>
                  </div>
                </div>
              </div>

              {/* 3 Steps Installment Flow */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                
                {/* Step 1 */}
                <div className="p-6 rounded-2xl bg-white dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800/80 hover:border-red-500/40 shadow-sm transition-all group">
                  <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/30 text-[#ef3838] flex items-center justify-center font-black text-sm mb-4 group-hover:scale-105 transition-transform">
                    01
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2 font-heading">
                    Initial Token Admission Fee
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Pay only a small nominal token amount of the total course fee at the time of enrollment to lock in your seat, allocate batch slots, and receive immediate LMS & study portal access.
                  </p>
                </div>

                {/* Step 2 */}
                <div className="p-6 rounded-2xl bg-white dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800/80 hover:border-blue-500/40 shadow-sm transition-all group">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 text-[#2575dc] flex items-center justify-center font-black text-sm mb-4 group-hover:scale-105 transition-transform">
                    02
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2 font-heading">
                    3 to 5 Flexible Installments
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Distribute the remaining balance across <strong>3 to 5 convenient monthly installments</strong> over a period of <strong>3 to 4 months</strong> with zero interest or third-party bank loan burden.
                  </p>
                </div>

                {/* Step 3 */}
                <div className="p-6 rounded-2xl bg-white dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800/80 hover:border-amber-500/40 shadow-sm transition-all group">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-500 dark:text-amber-400 flex items-center justify-center font-black text-sm mb-4 group-hover:scale-105 transition-transform">
                    03
                  </div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2 font-heading">
                    Clearance Before Certification
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    All tuition dues and installment balances <strong>must be 100% cleared</strong> prior to the final examination assessment and official certificate dispatch.
                  </p>
                </div>

              </div>

              {/* Mandatory Notice & Counselor Contact Box */}
              <div className="p-5 rounded-2xl bg-red-50/80 dark:bg-red-950/20 border border-red-200 dark:border-red-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-[#ef3838] shrink-0 mt-0.5" />
                  <div className="text-xs text-slate-700 dark:text-slate-300">
                    <strong className="text-slate-900 dark:text-white">Academy Policy Notice:</strong> Practical examination scheduling and issuance of the accredited diploma/certificate requires complete fee clearance without exception. Custom installment dates can be arranged upon request.
                  </div>
                </div>

                <a
                  href="#contact-form"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('name')?.focus();
                  }}
                  className="btn-3d-red px-5 py-2.5 rounded-xl text-xs font-bold text-white whitespace-nowrap shrink-0 shadow-md"
                >
                  Request Installment Plan
                </a>
              </div>

            </div>
          </Card3D>
        </AnimateOnScroll>

      </div>
    </section>
  );
};
