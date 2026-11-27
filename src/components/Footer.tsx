import { Wifi } from 'lucide-react';
import { PoweredByLogo } from './logos/PoweredByLogo';

export function Footer() {
  return (
    <footer className="h-[34px] flex-shrink-0 bg-[#F4F5F7] border-t border-[#DCE1E8] px-5 flex items-center justify-between select-none">
      {/* Left: Copyright + Green connection indicator */}
      <div className="flex items-center gap-2 text-[#6B7280]">
        <span className="text-[11px]">Mettl Online Assessment &copy; 2021-2031</span>
        <Wifi size={13} className="text-[#22A06B]" />
      </div>

      {/* Center: Helpline */}
      <div className="flex items-center gap-1.5 text-[#6B7280]">
        <span className="text-[11px]">
          Need Help? Contact us (Please add country code while dialing):
        </span>
        <span className="text-[12px] leading-none" role="img" aria-label="India">
          &#127470;&#127475;
        </span>
        <span className="text-[11px] font-medium text-[#4B5563]">+91 80471-80902</span>
      </div>

      {/* Right: Powered by Mercer Mettl */}
      <div className="flex items-center">
        <PoweredByLogo />
      </div>
    </footer>
  );
}
