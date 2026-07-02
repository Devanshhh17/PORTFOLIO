import React from 'react';
import { cn } from '../../utils/utils';

export const LiveProjectButton = ({ className, children = "Live Project", href }: { className?: string, children?: React.ReactNode, href?: string }) => {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "inline-flex rounded-full border-2 border-[#D7E2EA] px-8 py-3 sm:px-10 sm:py-3.5",
        "text-[#D7E2EA] font-medium uppercase tracking-widest text-sm sm:text-base",
        "transition-colors hover:bg-[#D7E2EA]/10 cursor-pointer",
        className
      )}
    >
      {children}
    </a>
  );
};
