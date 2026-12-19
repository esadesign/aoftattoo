import { LocaleContent, StudioInfo } from '../types/studio';

interface FooterProps {
  content: LocaleContent['footer'];
  studio?: StudioInfo;
}

export function Footer({ content }: FooterProps) {
  return (
    <footer className="bg-black/75 border-t border-white/15 pt-10 pb-20 sm:py-10 px-6">
      <div className="max-w-[1200px] mx-auto flex flex-col items-center justify-center text-center">
        <p className="text-xs sm:text-sm text-[#B8BCC6] tracking-wide">
          {content.copyright}
        </p>
      </div>
    </footer>
  );
}
