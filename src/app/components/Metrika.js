'use client';
import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

export const Metrika = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    const url = `${pathname}?${searchParams}`;
    ym('104110809', 'hit', url);
  }, [pathname, searchParams]);

  return null;
};
