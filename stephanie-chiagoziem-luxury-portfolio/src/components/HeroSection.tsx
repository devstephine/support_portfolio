import { motion } from 'motion/react';
import { ArrowDownRight, Download, Info, Mail, MapPin, Phone } from 'lucide-react';
import { CV_DOWNLOAD_FILENAME, CV_PDF_PATH, triggerCvDownload } from './Navbar';

const factCards = [
  {
    number: '8',
    label: '8 Tier 1 reply templates',
  },
  {
    number: '4',
    label: '4 key details collected in the first reply',
  },
  {
    number: '12',
    label: '12 sample tickets tracked',
  },
  {
    number: '8',
    label: '8 point KYC checklist',
  },
];

export function HeroSection() {
  const handleDownloadClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    void triggerCvDownload();
  };

  const scrollToTemplates = () => {
    const el = document.getElementById('reply-templates');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="top" className="pt-8 pb-12 sm:pt-12 sm:pb-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-white shadow-[0_10px_40px_rgba(38,24,66,0.06)] p-6 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-8 space-y-5">
              <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#6D28D9]">
                Remote Candidate Portfolio | Spendin (Neona Synergy)
              </p>

              <h1 className="font-heading text-[clamp(2rem,4vw,3.25rem)] font-bold leading-[1.12] tracking-tight text-[#261842] [text-wrap:balance]">
                Nwaekelumma Stephanie Chiagoziem .C
              </h1>

              <p className="font-heading text-lg sm:text-xl font-semibold text-[#6D28D9]">
                Customer Service Representative (Fintech Support)
              </p>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-[#334155]">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#6D28D9] shrink-0" aria-hidden="true" />
                  <span>Abuja, Nigeria</span>
                </span>
                <a
                  href="tel:+2348113941267"
                  className="inline-flex items-center gap-2 hover:text-[#6D28D9] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#6D28D9] shrink-0" aria-hidden="true" />
                  <span className="tabular-nums">+2348113941267</span>
                </a>
                <a
                  href="mailto:nwaekelummas@gmail.com"
                  className="inline-flex items-center gap-2 hover:text-[#6D28D9] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#6D28D9] shrink-0" aria-hidden="true" />
                  <span>nwaekelummas@gmail.com</span>
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <a
                  href={CV_PDF_PATH}
                  download={CV_DOWNLOAD_FILENAME}
                  onClick={handleDownloadClick}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm font-semibold rounded-xl bg-[#261842] text-white hover:bg-[#6D28D9] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 shadow-[0_6px_20px_rgba(38,24,66,0.18)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] focus-visible:ring-offset-2"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download CV (PDF)</span>
                </a>

                <button
                  type="button"
                  onClick={scrollToTemplates}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold rounded-xl bg-[#F5F3FF] text-[#261842] hover:bg-[#EDE9FE] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] focus-visible:ring-offset-2"
                >
                  <span>Explore Support Kit</span>
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl bg-[#F5F3FF] p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <Info className="w-5 h-5 text-[#6D28D9] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1.5">
                    <p className="font-heading text-sm font-bold text-[#261842]">
                      Sample Data Notice
                    </p>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#475569]">
                      All customer details, user IDs, transaction references, and
                      tickets shown on this page are sample data created to
                      demonstrate fintech support workflows.
                    </p>
                  </div>
                </div>

                <div className="rounded-xl bg-[#ECFDF5] px-4 py-3 text-xs font-medium text-[#059669]">
                  Ready for Email, Live Chat, WhatsApp Business, and Tier 1 to Tier 2 escalation workflows.
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {factCards.map((card) => (
            <div
              key={card.label}
              className="rounded-2xl bg-white p-6 shadow-[0_4px_20px_rgba(38,24,66,0.05)] flex flex-col justify-between gap-3"
            >
              <span className="font-heading text-3xl font-extrabold text-[#6D28D9] tabular-nums">
                {card.number}
              </span>
              <p className="text-sm font-semibold text-[#261842] leading-snug">
                {card.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
