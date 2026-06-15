import { Icon } from '@iconify/react';

interface SocialLinksProps {
  github?: string;
  linkedin?: string;
  email?: string;
  showLabel?: boolean;
  className?: string;
}

const LINK_CLASS =
  'p-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-400 ' +
  'hover:text-white hover:bg-indigo-600/20 hover:border-indigo-500/40 transition-all duration-200';

export default function SocialLinks({
  github   = 'https://github.com/Dmidha20',
  linkedin = 'https://www.linkedin.com/in/dhritimidha/',
  email    = 'mailto:dhritimidha98@gmail.com',
  showLabel = true,
  className = '',
}: SocialLinksProps) {
  return (
    <div className={`flex items-center gap-3 flex-wrap ${className}`}>
      {showLabel && (
        <>
          <span className="text-gray-500 text-sm font-medium">Connect with me</span>
          <div className="h-px w-8 bg-gray-700" />
        </>
      )}
      <div className="flex gap-3">
        <a href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={LINK_CLASS}>
          <Icon icon="mdi:github" className="w-5 h-5" />
        </a>
        <a href={linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={LINK_CLASS}>
          <Icon icon="mdi:linkedin" className="w-5 h-5" />
        </a>
        <a href={email} aria-label="Email" className={LINK_CLASS}>
          <Icon icon="lucide:mail" className="w-5 h-5" />
        </a>
      </div>
    </div>
  );
}
