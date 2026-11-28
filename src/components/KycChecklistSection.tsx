import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, RotateCcw } from 'lucide-react';

const kycChecklistPoints = [
  'ID is clear and uncropped',
  'Name matches the account',
  'ID is not expired',
  'Selfie is in good light with the face visible',
  'BVN or NIN matches',
  'Date of birth matches',
  'File is readable and in a supported format',
  'Documents are shared only through secure channels',
];

export function KycChecklistSection() {
  const [checkedIndices, setCheckedIndices] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setCheckedIndices((prev) =>
      prev.includes(index) ? prev.filter((item) => item !== index) : [...prev, index]
    );
  };

  const handleReset = () => setCheckedIndices([]);
  const handleCheckAll = () =>
    setCheckedIndices(kycChecklistPoints.map((_, idx) => idx));

  const verifiedCount = checkedIndices.length;

  return (
    <section id="kyc-checklist" className="py-12 sm:py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#6D28D9]">
              Verification Quality Review
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#261842] [text-wrap:balance]">
              KYC Checklist
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              An interactive 8 point verification checklist used before approving
              or escalating customer KYC submissions.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-xl bg-[#ECFDF5] px-4 py-2 text-xs sm:text-sm font-bold text-[#059669] tabular-nums">
              {verifiedCount} of 8 verified
            </span>

            <button
              type="button"
              onClick={handleCheckAll}
              className="px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl bg-white text-[#261842] shadow-[0_2px_10px_rgba(38,24,66,0.06)] hover:bg-[#F5F3FF] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
            >
              Verify All
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-xl bg-[#F5F3FF] text-[#475569] hover:text-[#261842] hover:bg-[#EDE9FE] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9]"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {kycChecklistPoints.map((point, index) => {
            const isChecked = checkedIndices.includes(index);
            return (
              <button
                key={point}
                type="button"
                role="checkbox"
                aria-checked={isChecked}
                onClick={() => toggleItem(index)}
                className={`text-left rounded-2xl p-5 flex items-center gap-4 transition-all duration-150 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] ${
                  isChecked
                    ? 'bg-[#ECFDF5] shadow-[0_4px_20px_rgba(5,150,105,0.12)]'
                    : 'bg-white shadow-[0_4px_20px_rgba(38,24,66,0.05)] hover:bg-[#F5F3FF]/70'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                    isChecked
                      ? 'bg-[#059669] text-white'
                      : 'bg-[#F5F3FF] text-transparent'
                  }`}
                >
                  <Check className="w-4 h-4" />
                </span>

                <div className="space-y-0.5">
                  <p
                    className={`text-sm sm:text-base font-semibold transition-colors ${
                      isChecked ? 'text-[#065F46]' : 'text-[#261842]'
                    }`}
                  >
                    <span className="tabular-nums text-[#6D28D9] mr-2">
                      {index + 1}.
                    </span>
                    <span>{point}</span>
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
