import { Award, FileText } from 'lucide-react';
import { CommitteeId } from '../data/apemunData';
import { DelegateBadgeTool } from './DelegateBadgeTool';
import { SecretariatPdfTool } from './SecretariatPdfTool';

export type PortalToolTab = 'badge' | 'pdf';

interface DelegatePortalToolsProps {
  activeTab: PortalToolTab;
  onTabChange: (tab: PortalToolTab) => void;
  delegateName: string;
  delegateEmail: string;
  institution: string;
  committeeId: CommitteeId;
  portfolio: string;
  onDelegateNameChange: (name: string) => void;
  onDelegateEmailChange: (email: string) => void;
  onInstitutionChange: (inst: string) => void;
  onPortfolioChange: (committeeId: CommitteeId, portfolio: string) => void;
}

export function DelegatePortalTools({
  activeTab,
  onTabChange,
  delegateName,
  delegateEmail,
  institution,
  committeeId,
  portfolio,
  onDelegateNameChange,
  onDelegateEmailChange,
  onInstitutionChange,
  onPortfolioChange,
}: DelegatePortalToolsProps) {
  return (
    <div id="delegate-tools" className="mt-12 rounded-2xl border border-[#D8CEBE] bg-[#FAF8F4] p-6 sm:p-8">
      {/* Header + Tool Switcher */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#E2D9CB] pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium tracking-widest text-[#6D5037] uppercase">
            Delegate Portal Utilities
          </p>
          <h3 className="mt-1.5 font-serif text-2xl font-bold text-[#2F2014] sm:text-3xl [text-wrap:balance]">
            Credential Badge &amp; Secretariat PDF Studio
          </h3>
        </div>

        {/* Segmented Control */}
        <div
          role="tablist"
          aria-label="Delegate Portal Tools"
          className="inline-flex w-full overflow-x-auto rounded-xl border border-[#D5CCB9] bg-[#F4F0E7] p-1 sm:w-auto"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'badge'}
            onClick={() => onTabChange('badge')}
            className={`inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:flex-initial ${
              activeTab === 'badge'
                ? 'bg-apemun-gradient text-[#FAF8F4] shadow-xs'
                : 'text-[#5E5449] hover:text-[#2F2014]'
            }`}
          >
            <Award className="h-4 w-4" aria-hidden="true" />
            <span>Delegate Badge</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'pdf'}
            onClick={() => onTabChange('pdf')}
            className={`inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer sm:flex-initial ${
              activeTab === 'pdf'
                ? 'bg-apemun-gradient text-[#FAF8F4] shadow-xs'
                : 'text-[#5E5449] hover:text-[#2F2014]'
            }`}
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>Create PDF for Secretariat</span>
          </button>
        </div>
      </div>

      {/* Active Tool Workspace */}
      <div className="mt-8">
        {activeTab === 'badge' ? (
          <DelegateBadgeTool
            delegateName={delegateName}
            institution={institution}
            committeeId={committeeId}
            portfolio={portfolio}
            onDelegateNameChange={onDelegateNameChange}
            onInstitutionChange={onInstitutionChange}
            onPortfolioChange={onPortfolioChange}
          />
        ) : (
          <SecretariatPdfTool
            delegateName={delegateName}
            delegateEmail={delegateEmail}
            institution={institution}
            committeeId={committeeId}
            portfolio={portfolio}
            onDelegateNameChange={onDelegateNameChange}
            onDelegateEmailChange={onDelegateEmailChange}
            onPortfolioChange={onPortfolioChange}
          />
        )}
      </div>
    </div>
  );
}
