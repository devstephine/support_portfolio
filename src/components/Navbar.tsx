import { Download } from 'lucide-react';

export const CV_PDF_PATH = './assets/aistudio/Stephanie_Nwaekelumma_CV_de9e0958.pdf';
export const CV_DOWNLOAD_FILENAME = 'Stephanie_Nwaekelumma_CV.pdf';

export async function triggerCvDownload(): Promise<void> {
  try {
    const response = await fetch(CV_PDF_PATH);
    if (!response.ok) {
      throw new Error('Failed to fetch CV PDF');
    }
    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = CV_DOWNLOAD_FILENAME;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  } catch {
    const fallbackLink = document.createElement('a');
    fallbackLink.href = CV_PDF_PATH;
    fallbackLink.download = CV_DOWNLOAD_FILENAME;
    document.body.appendChild(fallbackLink);
    fallbackLink.click();
    fallbackLink.remove();
  }
}

const navLinks = [
  { label: 'Reply Templates', href: '#reply-templates' },
  { label: 'Escalation Tracker', href: '#escalation-tracker' },
  { label: 'KYC Checklist', href: '#kyc-checklist' },
  { label: 'Background', href: '#background' },
];

export function Navbar() {
  const handleDownloadClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    void triggerCvDownload();
  };

  return (
    <header className="sticky top-0 z-50 px-4 sm:px-6 pt-3 pb-2 pointer-events-none">
      <div className="max-w-7xl mx-auto pointer-events-auto rounded-2xl bg-white/90 backdrop-blur-md shadow-[0_6px_28px_rgba(38,24,66,0.08)] px-4 sm:px-6 py-3 flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="#top"
          className="font-heading text-sm sm:text-base font-bold tracking-tight text-[#261842] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] rounded"
        >
          Stephanie Chiagoziem .C
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#334155]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 hover:text-[#6D28D9] transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center shrink-0">
          <a
            href={CV_PDF_PATH}
            download={CV_DOWNLOAD_FILENAME}
            onClick={handleDownloadClick}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl bg-[#261842] text-white hover:bg-[#6D28D9] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6D28D9] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Download CV (PDF)</span>
          </a>
        </div>
      </div>
    </header>
  );
}
