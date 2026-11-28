import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, ArrowUpRight, CheckCircle2, ShieldAlert } from 'lucide-react';

type TicketStatus =
  | 'Resolved Tier 1'
  | 'Escalated to Compliance'
  | 'Escalated to Engineering';

interface SampleTicket {
  ticketId: string;
  userId: string;
  issueCategory: string;
  transactionReference: string;
  timestamp: string;
  stepsAlreadyTried: string;
  evidenceAttached: string;
  status: TicketStatus;
  escalatedTo: string;
  hoursOpen: number;
}

const sampleTickets: SampleTicket[] = [
  {
    ticketId: 'TCK1001',
    userId: 'USR4102',
    issueCategory: 'Registration Error',
    transactionReference: 'N/A',
    timestamp: '26 Nov 2026, 09:15',
    stepsAlreadyTried: 'Verified email format and retried sign up',
    evidenceAttached: 'Signup error screenshot',
    status: 'Resolved Tier 1',
    escalatedTo: 'None',
    hoursOpen: 2,
  },
  {
    ticketId: 'TCK1002',
    userId: 'USR4118',
    issueCategory: 'Failed KYC Upload',
    transactionReference: 'N/A',
    timestamp: '26 Nov 2026, 11:40',
    stepsAlreadyTried: 'Checked ID expiry and lighting guidance',
    evidenceAttached: 'Rejection message screenshot',
    status: 'Resolved Tier 1',
    escalatedTo: 'None',
    hoursOpen: 4,
  },
  {
    ticketId: 'TCK1003',
    userId: 'USR4135',
    issueCategory: 'Delayed Deposit',
    transactionReference: 'TXN884120',
    timestamp: '25 Nov 2026, 14:20',
    stepsAlreadyTried: 'Confirmed bank receipt and checked deposit log',
    evidenceAttached: 'Bank transfer receipt',
    status: 'Escalated to Engineering',
    escalatedTo: 'Engineering',
    hoursOpen: 29,
  },
  {
    ticketId: 'TCK1004',
    userId: 'USR4149',
    issueCategory: 'Pending Withdrawal',
    transactionReference: 'TXN884205',
    timestamp: '26 Nov 2026, 16:05',
    stepsAlreadyTried: 'Verified destination bank and queue status',
    evidenceAttached: 'Pending screen screenshot',
    status: 'Escalated to Engineering',
    escalatedTo: 'Engineering',
    hoursOpen: 18,
  },
  {
    ticketId: 'TCK1005',
    userId: 'USR4161',
    issueCategory: 'Failed Transfer',
    transactionReference: 'TXN884319',
    timestamp: '26 Nov 2026, 17:50',
    stepsAlreadyTried: 'Checked reversal status and amount match',
    evidenceAttached: 'Error screen screenshot',
    status: 'Resolved Tier 1',
    escalatedTo: 'None',
    hoursOpen: 6,
  },
  {
    ticketId: 'TCK1006',
    userId: 'USR4177',
    issueCategory: 'OTP Login Issue',
    transactionReference: 'N/A',
    timestamp: '27 Nov 2026, 08:10',
    stepsAlreadyTried: 'Checked phone number and network sync',
    evidenceAttached: 'Login screen screenshot',
    status: 'Resolved Tier 1',
    escalatedTo: 'None',
    hoursOpen: 3,
  },
  {
    ticketId: 'TCK1007',
    userId: 'USR4184',
    issueCategory: 'Wrong Account Details',
    transactionReference: 'TXN884412',
    timestamp: '25 Nov 2026, 10:30',
    stepsAlreadyTried: 'Verified account entered and logged recall note',
    evidenceAttached: 'Confirmation screenshot',
    status: 'Escalated to Compliance',
    escalatedTo: 'Compliance',
    hoursOpen: 34,
  },
  {
    ticketId: 'TCK1008',
    userId: 'USR4199',
    issueCategory: 'Suspected Fraud Report',
    transactionReference: 'TXN884501',
    timestamp: '27 Nov 2026, 07:45',
    stepsAlreadyTried: 'Advised password reset and session lock',
    evidenceAttached: 'Alert screenshot',
    status: 'Escalated to Compliance',
    escalatedTo: 'Compliance',
    hoursOpen: 12,
  },
  {
    ticketId: 'TCK1009',
    userId: 'USR4210',
    issueCategory: 'Failed KYC Upload',
    transactionReference: 'N/A',
    timestamp: '25 Nov 2026, 13:05',
    stepsAlreadyTried: 'Checked BVN match and file format',
    evidenceAttached: 'ID and selfie review note',
    status: 'Escalated to Engineering',
    escalatedTo: 'Engineering',
    hoursOpen: 27,
  },
  {
    ticketId: 'TCK1010',
    userId: 'USR4224',
    issueCategory: 'Delayed Deposit',
    transactionReference: 'TXN884630',
    timestamp: '27 Nov 2026, 10:15',
    stepsAlreadyTried: 'Matched sender bank reference and credited log',
    evidenceAttached: 'Deposit receipt',
    status: 'Resolved Tier 1',
    escalatedTo: 'None',
    hoursOpen: 5,
  },
  {
    ticketId: 'TCK1011',
    userId: 'USR4238',
    issueCategory: 'Suspected Fraud Report',
    transactionReference: 'TXN884718',
    timestamp: '25 Nov 2026, 08:50',
    stepsAlreadyTried: 'Locked outbound actions and collected account email',
    evidenceAttached: 'Activity screenshot',
    status: 'Escalated to Compliance',
    escalatedTo: 'Compliance',
    hoursOpen: 41,
  },
  {
    ticketId: 'TCK1012',
    userId: 'USR4251',
    issueCategory: 'Pending Withdrawal',
    transactionReference: 'TXN884844',
    timestamp: '27 Nov 2026, 12:30',
    stepsAlreadyTried: 'Verified payout batch and confirmed settlement',
    evidenceAttached: 'Payout screenshot',
    status: 'Resolved Tier 1',
    escalatedTo: 'None',
    hoursOpen: 9,
  },
];

const statusFilters: TicketStatus[] = [
  'Resolved Tier 1',
  'Escalated to Compliance',
  'Escalated to Engineering',
];

export function EscalationTrackerSection() {
  const [selectedStatus, setSelectedStatus] = useState<TicketStatus | null>(null);

  const visibleTickets = useMemo(() => {
    if (!selectedStatus) return sampleTickets;
    return sampleTickets.filter((ticket) => ticket.status === selectedStatus);
  }, [selectedStatus]);

  const handleFilterClick = (status: TicketStatus) => {
    setSelectedStatus((prev) => (prev === status ? null : status));
  };

  return (
    <section
      id="escalation-tracker"
      className="py-12 sm:py-16 px-4 sm:px-6"
    >
      <div className="max-w-7xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#6D28D9]">
              Sample Ticket Operations
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#261842] [text-wrap:balance]">
              Escalation Tracker
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              12 sample tickets across 10 tracking fields. All tickets and
              customer IDs below are sample data. Any ticket open above 24 hours
              is highlighted.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {statusFilters.map((status) => {
              const isActive = selectedStatus === status;
              return (
                <button
                  key={status}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleFilterClick(status)}
                  className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] ${
                    isActive
                      ? 'bg-[#261842] text-white shadow-sm'
                      : 'bg-white text-[#334155] shadow-[0_2px_10px_rgba(38,24,66,0.06)] hover:bg-[#EDE9FE] hover:text-[#261842]'
                  }`}
                >
                  {status}
                </button>
              );
            })}

            {selectedStatus && (
              <button
                type="button"
                onClick={() => setSelectedStatus(null)}
                className="px-3 py-2 text-xs font-semibold text-[#6D28D9] hover:text-[#261842] underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
              >
                Show all 12
              </button>
            )}
          </div>
        </motion.div>

        <div className="rounded-3xl bg-white shadow-[0_8px_32px_rgba(38,24,66,0.06)] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1120px]">
              <thead>
                <tr className="bg-[#261842] text-white text-xs font-semibold">
                  <th scope="col" className="py-4 px-4 whitespace-nowrap">
                    Ticket ID
                  </th>
                  <th scope="col" className="py-4 px-4 whitespace-nowrap">
                    User ID
                  </th>
                  <th scope="col" className="py-4 px-4 whitespace-nowrap">
                    Issue Category
                  </th>
                  <th scope="col" className="py-4 px-4 whitespace-nowrap">
                    Transaction Reference
                  </th>
                  <th scope="col" className="py-4 px-4 whitespace-nowrap">
                    Timestamp
                  </th>
                  <th scope="col" className="py-4 px-4">
                    Steps Already Tried
                  </th>
                  <th scope="col" className="py-4 px-4">
                    Evidence Attached
                  </th>
                  <th scope="col" className="py-4 px-4 whitespace-nowrap">
                    Status
                  </th>
                  <th scope="col" className="py-4 px-4 whitespace-nowrap">
                    Escalated To
                  </th>
                  <th scope="col" className="py-4 px-4 text-right whitespace-nowrap">
                    Hours Open
                  </th>
                </tr>
              </thead>

              <tbody className="text-xs sm:text-sm">
                {visibleTickets.map((ticket, index) => {
                  const isOver24 = ticket.hoursOpen > 24;
                  const rowBg = isOver24
                    ? 'bg-[#FEF3C7]'
                    : index % 2 === 0
                    ? 'bg-white'
                    : 'bg-[#F8FAFC]';

                  return (
                    <tr
                      key={ticket.ticketId}
                      className={`${rowBg} hover:bg-[#F5F3FF]/80 transition-colors`}
                    >
                      <td className="py-3.5 px-4 font-semibold text-[#261842] tabular-nums whitespace-nowrap">
                        {ticket.ticketId}
                      </td>
                      <td className="py-3.5 px-4 text-[#334155] tabular-nums whitespace-nowrap">
                        {ticket.userId}
                      </td>
                      <td className="py-3.5 px-4 font-medium text-[#261842] whitespace-nowrap">
                        {ticket.issueCategory}
                      </td>
                      <td className="py-3.5 px-4 text-[#475569] tabular-nums whitespace-nowrap">
                        {ticket.transactionReference}
                      </td>
                      <td className="py-3.5 px-4 text-[#475569] tabular-nums whitespace-nowrap">
                        {ticket.timestamp}
                      </td>
                      <td className="py-3.5 px-4 text-[#334155] max-w-[220px]">
                        {ticket.stepsAlreadyTried}
                      </td>
                      <td className="py-3.5 px-4 text-[#475569] max-w-[180px]">
                        {ticket.evidenceAttached}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        {ticket.status === 'Resolved Tier 1' && (
                          <span className="inline-flex items-center gap-1.5 font-semibold text-[#059669]">
                            <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>{ticket.status}</span>
                          </span>
                        )}
                        {ticket.status === 'Escalated to Engineering' && (
                          <span className="inline-flex items-center gap-1.5 font-semibold text-[#6D28D9]">
                            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>{ticket.status}</span>
                          </span>
                        )}
                        {ticket.status === 'Escalated to Compliance' && (
                          <span className="inline-flex items-center gap-1.5 font-semibold text-[#B45309]">
                            <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                            <span>{ticket.status}</span>
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-[#334155] whitespace-nowrap">
                        {ticket.escalatedTo}
                      </td>
                      <td className="py-3.5 px-4 text-right tabular-nums whitespace-nowrap">
                        {isOver24 ? (
                          <span className="inline-flex items-center justify-end gap-1.5 font-bold text-[#92400E]">
                            <AlertTriangle className="w-4 h-4 text-[#D97706] shrink-0" aria-hidden="true" />
                            <span>{ticket.hoursOpen} hrs (Above 24)</span>
                          </span>
                        ) : (
                          <span className="font-medium text-[#261842]">
                            {ticket.hoursOpen} hrs
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
