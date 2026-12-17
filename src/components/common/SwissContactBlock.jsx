import { useState, useRef, useEffect } from 'react';
import { profile } from '../../data/profile';
import Toast from './Toast';

export default function SwissContactBlock({ sectionLabel = '(04) CONTACT' }) {
  const [copied, setCopied] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setToastVisible(true);
    } catch {
      setToastVisible(true);
    }

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setCopied(false);
      setToastVisible(false);
    }, 2800);
  };

  return (
    <section id="contact" className="pt-4 pb-8 scroll-mt-16">
      <div className="bg-[var(--swiss-red)] px-6 py-11 sm:px-12 sm:py-16 md:px-14 md:py-16">
        <div
          className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.08em] text-[#111111] mb-4 sm:mb-6"
          style={{ fontFamily: 'var(--font-mono)' }}
        >
          {sectionLabel}
        </div>

        <h2 className="swiss-cta-title text-[#111111] select-none mb-9 sm:mb-12">
          <span className="block">LET&apos;S</span>
          <span className="block">TALK.</span>
        </h2>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="bg-[#111111] text-white text-[11px] sm:text-[13px] font-semibold tracking-[0.04em] sm:tracking-[0.05em] uppercase px-4 sm:px-6 py-3 sm:py-3.5 rounded-full hover:bg-white hover:text-[#111111] transition-colors cursor-pointer max-w-full break-all sm:break-normal text-left"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            {copied ? 'COPIED ✓' : profile.email.toUpperCase()}
          </button>

          <a
            href={profile.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="border-[1.5px] border-[#111111] text-[#111111] text-[11px] sm:text-[13px] font-semibold tracking-[0.03em] px-4 sm:px-6 py-3 sm:py-3.5 rounded-full hover:bg-[#111111] hover:text-white transition-colors max-w-full break-all sm:break-normal"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            {profile.social.githubDisplay} &#8599;
          </a>

          <a
            href={profile.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="border-[1.5px] border-[#111111] text-[#111111] text-[11px] sm:text-[13px] font-semibold tracking-[0.03em] px-4 sm:px-6 py-3 sm:py-3.5 rounded-full hover:bg-[#111111] hover:text-white transition-colors max-w-full break-all sm:break-normal"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            {profile.social.linkedinDisplay} &#8599;
          </a>

          <a
            href={profile.social.leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="border-[1.5px] border-[#111111] text-[#111111] text-[11px] sm:text-[13px] font-semibold tracking-[0.03em] px-4 sm:px-6 py-3 sm:py-3.5 rounded-full hover:bg-[#111111] hover:text-white transition-colors max-w-full break-all sm:break-normal"
            style={{ fontFamily: 'var(--font-mono)' }}
          >
            {profile.social.leetcodeDisplay} &#8599;
          </a>
        </div>
      </div>

      <Toast message={`COPIED ${profile.email.toUpperCase()} TO CLIPBOARD`} visible={toastVisible} />
    </section>
  );
}
