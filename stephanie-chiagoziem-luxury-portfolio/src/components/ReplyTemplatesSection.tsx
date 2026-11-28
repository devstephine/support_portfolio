import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy } from 'lucide-react';

interface ReplyTemplate {
  id: string;
  tabLabel: string;
  replyText: string;
  fourDetails: [string, string, string, string];
}

const replyTemplates: ReplyTemplate[] = [
  {
    id: 'registration-error',
    tabLabel: 'Registration Error',
    replyText:
      'Thank you for reaching out to Spendin Support. I understand how inconvenient an error during sign up can feel, and I am glad to help you complete your registration. Once I receive the details below, I will review your account attempt and guide you on the exact next step right away. Please share: 1. Your full name as on your ID, 2. The phone number or email used, 3. The time of the error, and 4. A screenshot of the error message.',
    fourDetails: [
      'Name as on ID',
      'Phone or email used',
      'Time of the error',
      'Screenshot',
    ],
  },
  {
    id: 'failed-kyc-upload',
    tabLabel: 'Failed KYC Upload',
    replyText:
      'Thank you for contacting Spendin Support regarding your verification upload. Please rest assured that your profile remains active, and we can help you pass KYC smoothly. After checking your submission record, I will confirm the rejection reason and let you know how to reupload successfully. Please provide: 1. Your ID type, 2. Your name as typed, 3. The time of upload, and 4. A screenshot of the rejection message.',
    fourDetails: [
      'ID type',
      'Name as typed',
      'Time of upload',
      'Screenshot of the rejection message',
    ],
  },
  {
    id: 'delayed-deposit',
    tabLabel: 'Delayed Deposit',
    replyText:
      'Thank you for reaching out to Spendin Support about your deposit. I know waiting for funds to appear can be concerning, and I am here to check this promptly for you. With your transfer information, I will trace the incoming deposit and update you on the next step. Please send: 1. The transaction reference, 2. The time of transfer, 3. Your sending bank, and 4. A screenshot of the receipt.',
    fourDetails: [
      'Transaction reference',
      'Time',
      'Sending bank',
      'Screenshot of the receipt',
    ],
  },
  {
    id: 'pending-withdrawal',
    tabLabel: 'Pending Withdrawal',
    replyText:
      'Thank you for contacting Spendin Support regarding your withdrawal. Your funds are safely tracked, and I will gladly review your payout status so you know what to expect next. Once I verify the reference below, I will confirm the settlement progress or escalate to Engineering if delayed. Please provide: 1. The transaction reference, 2. The time of the withdrawal, 3. Your destination bank, and 4. A screenshot of the pending withdrawal.',
    fourDetails: [
      'Transaction reference',
      'Time',
      'Destination bank',
      'Screenshot',
    ],
  },
  {
    id: 'failed-transfer',
    tabLabel: 'Failed Transfer',
    replyText:
      'Thank you for reaching out to Spendin Support about your failed transfer. Please be assured that we check failed transactions carefully so any debited amount is properly accounted for. As soon as you share the details below, I will verify the transaction status and guide you on the next step. Kindly reply with: 1. The transaction reference, 2. The transfer amount, 3. The recipient bank, and 4. A screenshot of the error.',
    fourDetails: [
      'Transaction reference',
      'Amount',
      'Recipient bank',
      'Screenshot of the error',
    ],
  },
  {
    id: 'otp-login-issue',
    tabLabel: 'OTP Login Issue',
    replyText:
      'Thank you for contacting Spendin Support about your login code. I understand how important quick access to your account is, and I am ready to help resolve this. Using your attempt details, I can check OTP delivery and advise on the next step to get you signed in. Please share: 1. The phone number or email on the account, 2. The time of your last attempt, 3. Your mobile network or device, and 4. A screenshot of the issue.',
    fourDetails: [
      'Phone or email on the account',
      'Time of last attempt',
      'Network or device',
      'Screenshot',
    ],
  },
  {
    id: 'wrong-account-details',
    tabLabel: 'Wrong Account Details',
    replyText:
      'Thank you for reaching out to Spendin Support right away. I understand how stressful sending to the wrong account details can feel, and I will help review your transaction carefully. Once I verify your record, I will confirm the transfer status and explain the next step for a recall request with the receiving institution. Please send: 1. The transaction reference, 2. The account number entered, 3. The time of the transaction, and 4. A screenshot of the confirmation.',
    fourDetails: [
      'Transaction reference',
      'Account number entered',
      'Time',
      'Screenshot of the confirmation',
    ],
  },
  {
    id: 'suspected-fraud-report',
    tabLabel: 'Suspected Fraud Report',
    replyText:
      'Thank you for alerting Spendin Support immediately. Please remain calm and know that we take account safety seriously and act promptly on every report. For your protection, please secure your account right now by changing your password, signing out of unfamiliar sessions, and keeping your PIN and OTP private. Your case is being passed directly to our Compliance team for urgent investigation, and they will review your report once you confirm: 1. Your account email, 2. The time noticed, 3. The transaction reference, and 4. A screenshot of the alert or activity.',
    fourDetails: [
      'Account email',
      'Time noticed',
      'Transaction reference',
      'Screenshot',
    ],
  },
];

export function ReplyTemplatesSection() {
  const [activeId, setActiveId] = useState<string>(replyTemplates[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeTemplate =
    replyTemplates.find((item) => item.id === activeId) ?? replyTemplates[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeTemplate.replyText);
      setCopiedId(activeTemplate.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section
      id="reply-templates"
      className="py-12 sm:py-16 px-4 sm:px-6"
    >
      <div className="max-w-7xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-2 max-w-3xl"
        >
          <p className="text-xs sm:text-sm font-semibold text-[#6D28D9]">
            Tier 1 Communication Samples
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#261842] [text-wrap:balance]">
            Reply Templates
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
            Calm, structured Tier 1 responses built to thank the customer,
            reassure them, state the next step, and collect 4 key details in the
            first reply.
          </p>
        </motion.div>

        <div className="rounded-3xl bg-white shadow-[0_8px_32px_rgba(38,24,66,0.06)] p-5 sm:p-8 space-y-6">
          <div
            role="tablist"
            aria-label="Tier 1 customer reply templates"
            className="flex items-center gap-2 overflow-x-auto pb-2"
          >
            {replyTemplates.map((template, idx) => {
              const isSelected = template.id === activeTemplate.id;
              return (
                <button
                  key={template.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(template.id)}
                  className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] ${
                    isSelected
                      ? 'bg-[#261842] text-white shadow-sm'
                      : 'bg-[#F5F3FF] text-[#334155] hover:bg-[#EDE9FE] hover:text-[#261842]'
                  }`}
                >
                  <span>
                    {idx + 1}. {template.tabLabel}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            aria-label={activeTemplate.tabLabel}
            className="space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="font-heading text-lg sm:text-xl font-bold text-[#261842]">
                  {activeTemplate.tabLabel}
                </h3>
                <p className="text-xs font-medium text-[#64748B]">
                  Sample first reply template collecting 4 key details
                </p>
              </div>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-xl bg-[#6D28D9] text-white hover:bg-[#261842] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] focus-visible:ring-offset-2"
              >
                {copiedId === activeTemplate.id ? (
                  <>
                    <Check className="w-4 h-4 text-[#A7F3D0]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>Copy Reply</span>
                  </>
                )}
              </button>
            </div>

            <div className="rounded-2xl bg-[#F8FAFC] p-5 sm:p-7">
              <p className="text-sm sm:text-base leading-relaxed text-[#261842]">
                {activeTemplate.replyText}
              </p>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-semibold text-[#475569]">
                4 key details requested in this reply:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {activeTemplate.fourDetails.map((detail, idx) => (
                  <div
                    key={detail}
                    className="rounded-xl bg-[#F5F3FF] px-4 py-3 text-xs sm:text-sm font-medium text-[#261842]"
                  >
                    <span className="font-bold text-[#6D28D9] mr-1.5 tabular-nums">
                      {idx + 1}.
                    </span>
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
